#!/bin/sh
set -e

echo "Installing Node dependencies..."
npm ci
echo "Node dependencies installed."

echo "Waiting for API to be ready..."
node -e "const base=process.env.API_BASE||'http://api:3000';let attempts=0;const maxAttempts=60;const wait=()=>fetch(base+'/hello').then(r=>{if(r.ok){console.log('API is ready at '+base);process.exit(0);}throw new Error('Not ready');}).catch(()=>{attempts+=1;if(attempts>=maxAttempts){console.error('API did not become ready in time.');process.exit(1);}setTimeout(wait,1000);});wait();"

echo "Running Playwright API tests..."
npx playwright test
echo "Playwright test run completed."

echo "Checking artifacts..."
ls -la playwright-report/ || true
ls -la test-results/ || true
ls -la results.xml || true
