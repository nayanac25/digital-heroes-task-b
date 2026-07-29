# Engineering Improvement Plan — Task B

This project was created as part of the **Digital Heroes Full Stack Development Qualification Task — Task B: Inherit and Improve**.

The task evaluates how I would approach a working but poorly structured production codebase that serves real customers and cannot simply be rewritten from scratch.

The objective is to improve the system incrementally while reducing production risk and preserving existing customer-facing behaviour.

---

## Task Scenario

The inherited application:

- Serves real customers and cannot go down
- Has little or no automated test coverage
- Contains business logic directly inside route handlers
- Allows direct database access from the frontend
- Contains secrets committed to the repository
- Requires improvement without a risky big-bang rewrite

My approach focuses on **risk prioritization, incremental migration, test protection, separation of responsibilities, and gradual team adoption of engineering standards**.

---

# 1. Codebase Assessment

Because the application is already serving real customers, my first priority would be reducing security and operational risk rather than immediately restructuring the entire codebase.

## P0 — Immediate: Rotate Exposed Secrets

Actions:

- Remove credentials and secrets from source control
- Rotate all exposed credentials
- Move secrets to environment variables or an approved secret-management system
- Review repository history for additional exposure

**Risk if left unchanged:**  
Exposed credentials could allow unauthorized access to databases or external services even if the application itself continues working correctly.

## P1 — First Days: Protect Critical Behaviour With Tests

Before major refactoring, I would add characterization, integration, and smoke tests around critical flows such as:

- Authentication
- Authorization and permissions
- Business-critical endpoints
- Important customer operations

**Risk if left unchanged:**  
Refactoring without tests could silently change behaviour that existing customers depend on.

## P1 — First Week: Remove Direct Database Access From Frontend

Database operations should move behind authenticated backend APIs.

The backend should become responsible for:

- Authorization
- Validation
- Business rules
- Database operations

**Risk if left unchanged:**  
Client-side controls can potentially be bypassed and may expose data or unauthorized operations.

## P2 — Incremental: Extract Business Logic From Route Handlers

Business logic should gradually move from large route handlers into dedicated service modules.

This makes the code easier to:

- Test
- Review
- Reuse
- Maintain
- Modify safely

### What I Would Not Change First

During initial stabilization I would avoid:

- Framework migration
- Complete database redesign
- Large dependency upgrades
- Cosmetic rewrites
- Full application rewrite

These changes create a large regression surface without solving the most urgent security and reliability problems.

---

# 2. Phased Migration Plan

The migration should happen incrementally rather than through a big-bang rewrite.

Old and new implementations may temporarily coexist while each replacement is tested and verified.

## Week 1 — Stabilize & Secure

Goal: **Reduce immediate production risk without changing core behaviour.**

Actions:

- Rotate exposed credentials
- Remove secrets from the repository
- Document important customer flows
- Add smoke tests around critical endpoints
- Add centralized error handling
- Add basic production logging
- Prevent additional direct database access from being introduced in frontend code

### What Ships

Secret remediation, initial safety tests, centralized error handling, and basic production observability.

---

## Month 1 — Create Safe Boundaries

Goal: **Separate responsibilities while preserving existing API behaviour.**

Actions:

- Move frontend database operations behind authenticated backend APIs
- Introduce request validation
- Standardize API error responses
- Extract high-risk business rules from route handlers into services
- Expand integration tests around permissions and critical workflows
- Add CI checks for tests and linting

### What Ships

Backend API boundaries, service-layer extraction, validation, improved test coverage, and automated CI protection.

---

## Quarter 1 — Scale the Improvement

Goal: **Turn initial improvements into sustainable engineering practices.**

Actions:

- Incrementally migrate remaining legacy routes to service-based architecture
- Increase automated coverage based on production risk
- Improve monitoring for latency and errors
- Monitor important business operations
- Retire legacy database access paths only after replacements are verified
- Review larger architectural changes using production evidence

### What Ships

Broader service architecture, stronger monitoring, safer legacy retirement, and documented engineering practices.

### No Big-Bang Rewrite

Existing and improved paths can temporarily coexist.

I would migrate one business capability at a time, verify it through tests and production monitoring, and only then remove the legacy implementation.

This keeps rollback possible throughout the migration.

---

# 3. Concrete Refactor

The example demonstrates a realistic Express route where HTTP handling, validation, business logic, and database access are tightly coupled.

## Before — Coupled Route Handler

```javascript
router.post("/orders", async (req, res) => {
  try {
    const { customerId, productId, quantity } = req.body;

    if (!customerId || !productId || !quantity) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        message: "Insufficient stock",
      });
    }

    const total = product.price * quantity;

    const order = await Order.create({
      customerId,
      productId,
      quantity,
      total,
    });

    product.stock -= quantity;
    await product.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
```

### Problems

The route is responsible for too many concerns:

- HTTP request handling
- Input validation
- Product lookup
- Business rules
- Price calculation
- Database writes
- Error handling

This makes the code harder to test and safely modify.

---

## After — Thin Route + Controller + Service

```javascript
// route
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
  quantity,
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
    total: product.price * quantity,
  });

  product.stock -= quantity;
  await product.save();

  return order;
};
```

## What Improved?

### Separated Responsibilities

HTTP handling remains in the controller while business rules live in the service layer.

### Easier to Test

Order business rules can be tested independently without constructing HTTP requests for every scenario.

### Consistent Error Handling

Errors can be forwarded to centralized error middleware instead of implementing separate response logic inside every route.

### Safer Incremental Migration

The public API endpoint and successful response behaviour can remain compatible while the internal implementation changes.

This means existing consumers do not need to migrate at the same time.

---

# 4. Engineering Standards & Team Adoption

I would introduce a small set of standards focused on reducing real production risk rather than adding unnecessary process.

## Pull Requests & Code Review

Production changes should use small pull requests with at least one reviewer.

Reviews should focus on:

- Correctness
- Security
- Maintainability
- Unintended behaviour changes

## Automated Testing

Critical business flows should have automated tests.

Where practical, bug fixes should include regression tests to reduce the chance of the same issue returning.

## Linting & Formatting

Shared linting and formatting rules should run automatically through CI.

This allows code reviews to focus on behaviour rather than formatting disagreements.

## Secrets & Configuration

Credentials must never be committed to source control.

Environment variables or an approved secret-management system should be used for sensitive configuration.

## API & Error Conventions

APIs should use consistent:

- Validation
- HTTP status codes
- Error response structures

Business logic should remain outside route handlers wherever practical.

## Observability & Documentation

Important production operations should have useful logging and monitoring.

Architecture decisions, setup instructions, and operational procedures should be documented close to the code.

---

# Team Adoption Strategy

I would not introduce every engineering rule at once.

Instead, I would begin with standards that solve visible problems such as production bugs, exposed secrets, or difficult code reviews.

### Start Small

Introduce a few high-value rules before expanding the process.

### Automate Wherever Possible

Use CI, linting, formatting, and tests to automatically enforce mechanical rules.

### Explain the Reason

Connect each standard to an actual engineering or customer risk rather than presenting it as bureaucracy.

### Lead by Example

Apply the standards consistently in my own changes and help teammates use them.

### Measure the Result

Track useful indicators such as:

- Failed deployments
- Recurring bugs
- Review time
- Production incidents

### Improve Gradually

Gather feedback from the team and strengthen standards as the workflow becomes familiar.

---

# Tech Stack

- React.js
- Vite
- JavaScript
- HTML5
- CSS3

---

# Local Setup

Clone the repository:

```bash
git clone <repository-url>
```

Enter the project directory:

```bash
cd digital-heroes-task-b
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

---

# Deployment

The project is intended to be deployed as a public website for evaluation.

**Live URL:** To be added after deployment

---

# Digital Heroes Training Task

This project was created for the **Digital Heroes Full Stack Development Qualification Task — Task B: Inherit and Improve**.

The live website includes the required visible credit:

**Built for Digital Heroes Training Task**

Digital Heroes: `digitalheroesco.com`

---

# Author

Nayana Chafekar

Full Stack / MERN Stack Developer

## AI Usage

I used AI as a supporting tool during this task to clarify requirements, brainstorm implementation approaches, review code structure, and troubleshoot issues during development. I reviewed the suggestions before using them and adapted the implementation, UI, documentation, refactoring example, migration plan, and engineering decisions based on my own understanding of the task. I manually reviewed and verified the final work and made changes where needed.