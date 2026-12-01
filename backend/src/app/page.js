export default function ApiHomePage() {
  return (
    <main style={{ fontFamily: 'monospace', padding: '2rem', background: '#070B14', color: '#F8FAFC', minHeight: '100vh' }}>
      <h1>Alaa Qrajah — Headless Portfolio REST API</h1>
      <p>Status: Running on /api/*</p>
      <ul>
        <li>GET /api/health</li>
        <li>POST /api/auth/login</li>
        <li>GET, PUT /api/profile</li>
        <li>GET, POST /api/projects</li>
        <li>GET, PUT, DELETE /api/projects/[id]</li>
        <li>GET, POST /api/skills</li>
        <li>PUT, DELETE /api/skills/[id]</li>
        <li>GET, POST /api/experience</li>
        <li>PUT, DELETE /api/experience/[id]</li>
        <li>POST, GET /api/messages</li>
        <li>PATCH, DELETE /api/messages/[id]</li>
        <li>POST /api/seed</li>
      </ul>
    </main>
  );
}
