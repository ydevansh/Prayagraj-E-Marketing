import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

function RoutePlaceholder({ title, path }) {
  return (
    <section className="section">
      <div className="container">
        <div className="card text-center fadeIn" style={{ maxWidth: '640px', marginInline: 'auto' }}>
          <span className="eyebrow">Route Ready</span>
          <h1 className="section-heading">{title}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Temporary placeholder for <code>{path}</code>. Page content will be
            implemented in upcoming steps.
          </p>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<RoutePlaceholder title="Prayagraj E-Marketing" path="/" />}
          />
          <Route
            path="/services"
            element={<RoutePlaceholder title="Services" path="/services" />}
          />
          <Route
            path="/businesses"
            element={<RoutePlaceholder title="Businesses" path="/businesses" />}
          />
          <Route
            path="/about"
            element={<RoutePlaceholder title="About Us" path="/about" />}
          />
          <Route
            path="/portfolio"
            element={<RoutePlaceholder title="Portfolio" path="/portfolio" />}
          />
          <Route
            path="/blog"
            element={<RoutePlaceholder title="Blog" path="/blog" />}
          />
          <Route
            path="/contact"
            element={<RoutePlaceholder title="Contact & Get a Quote" path="/contact" />}
          />
          <Route
            path="*"
            element={<RoutePlaceholder title="Page Not Found" path="*" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
