const App = () => {
  return (
    <div className="app">
      <header className="hero">
        <nav className="navbar">
          <div className="brand">Engineering Improvement Plan</div>

          <div className="nav-links">
            <a href="#assessment">Assessment</a>
            <a href="#migration">Migration Plan</a>
            <a href="#refactor">Refactor</a>
            <a href="#standards">Standards</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">DIGITAL HEROES — FULL STACK DEVELOPMENT</p>

          <h1>Inherit & Improve</h1>

          <p className="hero-description">
            A practical engineering plan for safely improving a live,
            business-critical codebase without disrupting existing customers.
          </p>

          <div className="hero-meta">
            <span>Prepared by Nayana Chafekar</span>
            <span>Task B</span>
          </div>
        </div>
      </header>

      <main>
        <section id="assessment" className="section">
          <p className="section-number">01</p>
          <h2>Codebase Assessment</h2>

          <p className="section-intro">
            The system serves real customers, so my first goal would not be to
            make the code beautiful. It would be to reduce security and
            operational risk while preserving existing behaviour.
          </p>

          <div className="assessment-grid">
            <article className="assessment-card critical">
              <div className="card-top">
                <span className="priority">P0 — Immediate</span>
                <span className="risk">Critical Risk</span>
              </div>

              <h3>Rotate exposed secrets</h3>

              <p>
                Remove credentials from the repository, rotate every exposed
                secret, move them to environment variables or a managed secret
                store, and review repository history for additional exposure.
              </p>

              <div className="risk-box">
                <strong>Risk if left:</strong>
                <span>
                  Database or service credentials could be abused even if the
                  application itself is functioning correctly.
                </span>
              </div>
            </article>

            <article className="assessment-card high">
              <div className="card-top">
                <span className="priority">P1 — First days</span>
                <span className="risk">High Risk</span>
              </div>

              <h3>Protect critical behaviour with tests</h3>

              <p>
                Add characterization and integration tests around
                authentication, permissions, payments or other business-critical
                flows before restructuring existing code.
              </p>

              <div className="risk-box">
                <strong>Risk if left:</strong>
                <span>
                  Refactoring without a safety net can silently break behaviour
                  that real customers currently depend on.
                </span>
              </div>
            </article>

            <article className="assessment-card high">
              <div className="card-top">
                <span className="priority">P1 — First week</span>
                <span className="risk">High Risk</span>
              </div>

              <h3>Remove direct database access from the frontend</h3>

              <p>
                Introduce authenticated backend API boundaries and move
                authorization, validation, and database operations to the
                server.
              </p>

              <div className="risk-box">
                <strong>Risk if left:</strong>
                <span>
                  Client-side controls can be bypassed, potentially exposing
                  data or allowing unauthorized operations.
                </span>
              </div>
            </article>

            <article className="assessment-card medium">
              <div className="card-top">
                <span className="priority">P2 — Incremental</span>
                <span className="risk">Medium Risk</span>
              </div>

              <h3>Extract business logic from route handlers</h3>

              <p>
                Move business rules into service modules gradually, starting
                with routes that change important customer or financial data.
              </p>

              <div className="risk-box">
                <strong>Risk if left:</strong>
                <span>
                  Coupled route handlers become difficult to test, reuse,
                  review, and modify safely as the product grows.
                </span>
              </div>
            </article>
          </div>

          <div className="defer-box">
            <h3>What I would intentionally not change first</h3>
            <p>
              I would avoid a framework migration, database redesign, broad
              dependency upgrade, or cosmetic rewrite during the initial
              stabilization period. These changes create large regression
              surfaces without addressing the most urgent security and
              reliability risks.
            </p>
          </div>
        </section>

        <section id="migration" className="section migration-section">
          <p className="section-number">02</p>
          <h2>Phased Migration Plan</h2>

          <p className="section-intro">
            I would improve the system incrementally rather than pause
            development for a risky rewrite. Each phase should leave production
            in a safer and more maintainable state while continuing to serve
            customers.
          </p>

          <div className="timeline">
            <article className="phase-card">
              <div className="phase-label">WEEK 1</div>
              <h3>Stabilize & Secure</h3>
              <p className="phase-goal">
                Goal: Reduce immediate production risk without changing core
                behaviour.
              </p>

              <ul>
                <li>
                  Rotate exposed credentials and remove secrets from the
                  repository.
                </li>
                <li>
                  Document critical customer flows and current production
                  behaviour.
                </li>
                <li>
                  Add smoke tests for authentication and business-critical
                  endpoints.
                </li>
                <li>
                  Add centralized error handling and basic production logging.
                </li>
                <li>
                  Prevent new direct database calls from being added to the
                  frontend.
                </li>
              </ul>

              <div className="ships">
                <strong>What ships:</strong>
                <span>
                  Secret remediation, initial safety tests, error handling and
                  production observability.
                </span>
              </div>
            </article>

            <article className="phase-card">
              <div className="phase-label">MONTH 1</div>
              <h3>Create Safe Boundaries</h3>
              <p className="phase-goal">
                Goal: Gradually separate responsibilities while preserving API
                behaviour.
              </p>

              <ul>
                <li>
                  Move frontend database operations behind authenticated APIs.
                </li>
                <li>
                  Introduce request validation and consistent API error
                  responses.
                </li>
                <li>
                  Extract high-risk business rules from route handlers into
                  services.
                </li>
                <li>
                  Expand integration tests around permissions and critical
                  workflows.
                </li>
                <li>
                  Add CI checks for tests and linting before code can be merged.
                </li>
              </ul>

              <div className="ships">
                <strong>What ships:</strong>
                <span>
                  Backend API boundaries, service-layer extraction, validation
                  and automated CI protection.
                </span>
              </div>
            </article>

            <article className="phase-card">
              <div className="phase-label">QUARTER 1</div>
              <h3>Scale the Improvement</h3>
              <p className="phase-goal">
                Goal: Turn the initial improvements into sustainable engineering
                practice.
              </p>

              <ul>
                <li>
                  Migrate remaining legacy routes incrementally to the service
                  pattern.
                </li>
                <li>
                  Increase automated coverage based on production risk, not raw
                  percentage.
                </li>
                <li>
                  Add monitoring for latency, errors and important business
                  operations.
                </li>
                <li>
                  Retire old database access paths only after their replacements
                  are proven.
                </li>
                <li>
                  Review larger architectural changes using production evidence.
                </li>
              </ul>

              <div className="ships">
                <strong>What ships:</strong>
                <span>
                  Broader service architecture, stronger monitoring, safer
                  legacy retirement and documented engineering patterns.
                </span>
              </div>
            </article>
          </div>

          <div className="migration-principle">
            <strong>No big-bang rewrite.</strong>
            <p>
              Old and new paths can temporarily coexist. I would migrate one
              business capability at a time, verify it through tests and
              production monitoring, and only then remove the legacy path. This
              keeps rollback possible throughout the migration.
            </p>
          </div>
        </section>

        <section id="refactor" className="section refactor-section">
          <p className="section-number">03</p>
          <h2>Concrete Refactor</h2>

          <p className="section-intro">
            The example below represents a realistic legacy Express route where
            validation, business logic and database access are tightly coupled.
            I would refactor it incrementally without changing the API contract.
          </p>

          <div className="code-comparison">
            <article className="code-card bad-code">
              <div className="code-heading">
                <span>BEFORE</span>
                <strong>Coupled Route Handler</strong>
              </div>

              <pre>
                <code>{`router.post("/orders", async (req, res) => {
  try {
    const { customerId, productId, quantity } = req.body;

    if (!customerId || !productId || !quantity) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    const total = product.price * quantity;

    const order = await Order.create({
      customerId,
      productId,
      quantity,
      total
    });

    product.stock -= quantity;
    await product.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});`}</code>
              </pre>
            </article>

            <article className="code-card good-code">
              <div className="code-heading">
                <span>AFTER</span>
                <strong>Thin Route + Service Layer</strong>
              </div>

              <pre>
                <code>{`// route
router.post("/orders", createOrder);

// controller
export const createOrder = async (req, res, next) => {
  try {
    const order = await orderService.create(req.body);

    return res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

// service
export const create = async ({
  customerId,
  productId,
  quantity
}) => {
  if (!customerId || !productId || !quantity) {
    throw new ValidationError("Missing required fields");
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  if (product.stock < quantity) {
    throw new ValidationError("Insufficient stock");
  }

  const order = await Order.create({
    customerId,
    productId,
    quantity,
    total: product.price * quantity
  });

  product.stock -= quantity;
  await product.save();

  return order;
};`}</code>
              </pre>
            </article>
          </div>

          <div className="improvement-grid">
            <article className="improvement-card">
              <span>01</span>
              <h3>Separated Responsibilities</h3>
              <p>
                HTTP handling stays in the controller while business rules live
                in the service. Each layer now has one clear responsibility.
              </p>
            </article>

            <article className="improvement-card">
              <span>02</span>
              <h3>Easier to Test</h3>
              <p>
                Order rules can now be tested independently without constructing
                HTTP requests for every business scenario.
              </p>
            </article>

            <article className="improvement-card">
              <span>03</span>
              <h3>Consistent Error Handling</h3>
              <p>
                Errors are forwarded to centralized middleware instead of every
                route implementing its own error response logic.
              </p>
            </article>

            <article className="improvement-card">
              <span>04</span>
              <h3>Safer Incremental Migration</h3>
              <p>
                The external endpoint can remain unchanged while its internal
                implementation is improved, reducing customer-facing risk.
              </p>
            </article>
          </div>

          <div className="refactor-note">
            <strong>What intentionally stays the same?</strong>
            <p>
              The endpoint, request shape and successful response behaviour
              remain compatible. This allows the refactor to ship behind the
              existing API instead of requiring consumers to migrate at the same
              time.
            </p>
          </div>
        </section>


        {/* ======= ENGINEERING STANDARDS ======== */}

        <section id="standards" className="section standards-section">
          <div className="section-heading">
            <span className="section-number">04</span>
            <h2>Engineering Standards & Team Adoption</h2>
            <p>
              The goal is not to introduce process for its own sake. I would
              introduce a small set of standards that directly reduce production
              risk and make future changes easier to review, test and maintain.
            </p>
          </div>

          <div className="standards-grid">
            <div className="standard-card">
              <span>01</span>
              <h3>Pull Requests & Code Review</h3>
              <p>
                Production changes should go through small pull requests with at
                least one reviewer. Reviews should focus on correctness,
                security, maintainability and unintended behaviour changes.
              </p>
            </div>

            <div className="standard-card">
              <span>02</span>
              <h3>Automated Testing</h3>
              <p>
                Critical business flows must have automated tests. New bug fixes
                should include regression tests where practical so the same
                failure is less likely to return.
              </p>
            </div>

            <div className="standard-card">
              <span>03</span>
              <h3>Linting & Formatting</h3>
              <p>
                Use shared linting and formatting rules and run them
                automatically in CI. This keeps reviews focused on behaviour
                instead of formatting disagreements.
              </p>
            </div>

            <div className="standard-card">
              <span>04</span>
              <h3>Secrets & Configuration</h3>
              <p>
                Credentials must never be committed to source control.
                Environment variables or an approved secret-management system
                should be used, with documented configuration requirements.
              </p>
            </div>

            <div className="standard-card">
              <span>05</span>
              <h3>API & Error Conventions</h3>
              <p>
                APIs should use consistent validation, status codes and error
                response structures. Business logic should live outside route
                handlers wherever practical.
              </p>
            </div>

            <div className="standard-card">
              <span>06</span>
              <h3>Observability & Documentation</h3>
              <p>
                Important production operations should have useful logs and
                monitoring. Architecture decisions, setup instructions and
                important operational procedures should be documented close to
                the code.
              </p>
            </div>
          </div>

          <div className="adoption-box">
            <span className="section-number">TEAM ADOPTION</span>
            <h3>How I would introduce these standards to a resistant team</h3>

            <p>
              I would avoid introducing every rule at once. I would start with
              the standards that solve the team's most visible problems, such as
              production bugs, exposed secrets or difficult reviews.
            </p>

            <ul>
              <li>
                <strong>Start small:</strong> introduce a few high-value rules
                first instead of a large process change.
              </li>

              <li>
                <strong>Automate wherever possible:</strong> let CI, linting and
                tests enforce mechanical rules instead of relying on developers
                to remember them manually.
              </li>

              <li>
                <strong>Explain the reason:</strong> connect each standard to an
                actual engineering or customer risk rather than presenting it as
                bureaucracy.
              </li>

              <li>
                <strong>Lead by example:</strong> apply the standards
                consistently in my own pull requests and help teammates adopt
                them.
              </li>

              <li>
                <strong>Measure the result:</strong> track indicators such as
                failed deployments, recurring bugs and review time to show
                whether the changes are helping.
              </li>

              <li>
                <strong>Improve gradually:</strong> gather team feedback and
                tighten standards as the workflow becomes familiar.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          Built for Digital Heroes Training Task{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
          >
            Digital Heroes
          </a>
        </p>
      </footer>
    </div>
  );
};

export default App;
