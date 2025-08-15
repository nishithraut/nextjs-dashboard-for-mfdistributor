import fs from 'fs';
import path from 'path';
import { calculateTotals } from '../../../utils/calculate';

export async function GET() {
  
  const filePath = path.join(process.cwd(), 'public', 'mock.json');
  
  // aead and parse JSON
  const fileData = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileData);

  // calculate totals
  const totals = calculateTotals(data);
  console.log('Calculated totals:', totals);

  //  json to frontend
  return new Response(JSON.stringify(totals), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
