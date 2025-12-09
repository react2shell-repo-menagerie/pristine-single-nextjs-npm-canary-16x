export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application</h1>
      <h2>Next.js 16.x Canary Version Test</h2>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        <p><strong>Next.js Version:</strong> 16.1.0-canary.12</p>
        <p>This 16.x canary version is SAFE (16.1.0-canary.12 or later)</p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>16.x Canary Version Matrix:</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#e9ecef' }}>
              <th style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>Version Range</th>
              <th style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>Status</th>
              <th style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>Patch Target</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>16.0.0-canary.* through 16.1.0-canary.11</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6', color: '#dc3545' }}>Vulnerable</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>16.1.0-canary.12</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>16.1.0-canary.12+</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6', color: '#28a745' }}>Safe</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>-</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>16.0.7+ (stable)</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6', color: '#28a745' }}>Safe</td>
              <td style={{ padding: '0.5rem', border: '1px solid #dee2e6' }}>-</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Why Canary Versions Are Tricky:</h3>
        <ul>
          <li>Canary versions follow different numbering than stable releases</li>
          <li>Each major version has its own canary track (15.x canaries vs 16.x canaries)</li>
          <li>Fix versions differ: 15.x canaries patch to 15.6.0-canary.58, 16.x to 16.1.0-canary.12</li>
          <li>Scanners must parse and compare canary version numbers correctly</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>
    </main>
  )
}
