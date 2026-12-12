import { syncQueue } from './ingestion/syncWorker';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { Pool } from 'pg';
import type { Property } from './types';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 3000,
    query_timeout: 5000,
});

pool.on('error', (err) => {
  console.error('Database connection error:', err.message);
});

// Health check
app.get('/health', async (_req: Request, res: Response) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'healthy', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'unhealthy', error: 'Database temporarily unavailable' });
  }
});

// API Routes
app.get('/api/properties', async (req: Request, res: Response) => {
  const { minPrice, propertyType } = req.query;
  if (minPrice !== undefined && (typeof minPrice !== 'string' || !/^\d+$/.test(minPrice) || Number(minPrice) > 2147483647)) {
    res.status(400).json({ error: 'Minimum price must be a non-negative whole number.' });
    return;
  }
  if (propertyType !== undefined && (typeof propertyType !== 'string' || !['all', 'single-family', 'condo', 'townhouse'].includes(propertyType))) {
    res.status(400).json({ error: 'Invalid property type.' });
    return;
  }
  let query = 'SELECT * FROM properties WHERE 1=1';
  const values: (string | number)[] = [];

  if (minPrice) {
    values.push(Number(minPrice));
    query += ` AND price >= $${values.length}`;
  }

  if (propertyType && propertyType !== 'all') {
    values.push(String(propertyType));
    query += ` AND property_type = $${values.length}`;
  }

  try {
    const result = await pool.query(query + ' ORDER BY id', values);
    const properties: Property[] = result.rows.map(
      (row: Record<string, unknown>) => ({
        id: String(row.id),
        title: String(row.title),
        price: Number(row.price),
        bedrooms: Number(row.bedrooms),
        bathrooms: parseFloat(String(row.bathrooms)),
        squareFeet: Number(row.square_feet),
        imageUrl: String(row.image_url),
        imageAlt: String(row.image_alt),
        propertyType: String(row.property_type) as Property['propertyType'],
        address: {
          street: String(row.street),
          city: String(row.city),
          state: String(row.state),
          zipCode: String(row.zip_code),
        },
      })
    );
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: 'Database temporarily unavailable' });
  }
});

app.get('/api/sponsors', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM sponsors LIMIT 1');
    if (result.rows.length === 0) {
      res.status(404).json({ message: 'No sponsor available' });
      return;
    }

    const row = result.rows[0] as Record<string, unknown>;
    res.json({
      id: row.id,
      businessName: row.business_name,
      headline: row.headline,
      ctaText: row.cta_text,
      targetUrl: row.target_url,
      logoUrl: row.logo_url,
      logoAlt: row.logo_alt,
    });
  } catch (err) {
    res.status(500).json({ error: 'Database temporarily unavailable' });
  }
});


// Protected manual MLS synchronization endpoint
app.post('/api/admin/trigger-sync', async (req, res) => {
  const adminKey = process.env.ADMIN_API_KEY;

  if (!adminKey) {
    res.status(503).json({ error: 'Admin API not configured' });
    return;
  }

  if (req.headers['x-admin-api-key'] !== adminKey) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  try {
    const job = await syncQueue.add('manual-mls-sync', {});
    res.status(202).json({
      message: 'MLS synchronization queued',
      jobId: job.id
    });
  } catch {
    res.status(503).json({
      error: 'Synchronization queue unavailable'
    });
  }
});

// Local-only chaos testing fixture, disabled by default
app.get('/__chaos/reso-500', (_req, res) => {
  if (process.env.CHAOS_TEST_MODE !== 'true') {
    res.sendStatus(404);
    return;
  }

  res.status(500).json({
    error: 'Simulated upstream MLS failure'
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
