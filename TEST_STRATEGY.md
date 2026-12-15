# Test Case Automation Strategy

This project targets the public Sauce Demo site. The recommendations below build on the current Playwright coverage and account for the site's seeded test users and intentionally problematic behaviors.

## Already Automated

| Test area | Current coverage | Rationale |
| --- | --- | --- |
| Successful login | `standard_user` reaches the inventory page and products are present. | A core, repeatable entry point is already protected. |
| Locked account | `locked_out_user` sees the expected error and cannot access inventory. | The important known authentication exception is covered. |
| Purchase flow | Adds two products from the listing and detail page, verifies cart contents and quantities, checks subtotal/tax/total consistency, and completes checkout. | This covers the primary customer journey and important cross-page data. |
| Product sorting | Verifies name and price ordering in both directions. | Deterministic sorting is easy to regress and has exact expected results. |
| Core Web Vitals | Collects LCP, CLS, INP, and TTFB while exercising inventory interactions in Chromium. | Useful as a performance signal, though a shared public site can make strict thresholds noisy. |

## Automate Next

| Priority | Test case | Rationale |
| --- | --- | --- |
| High | Cart add/remove state: add one product, verify the button and cart badge update, remove it, and verify both return to the empty state. | The existing purchase test checks that products arrive in the cart, but not the reversible state transitions or badge behavior. These are deterministic and frequently used. |
| High | Checkout required-field validation: submit with all fields empty, then with each required field missing; verify the relevant error and that checkout does not advance. | The current purchase test only submits valid information. Validation failures are repeatable and protect a critical form boundary. |
| High | Cart empty and checkout navigation: open an empty cart, verify its state, and verify checkout cannot proceed without items. | This covers an important boundary not exercised by the successful purchase path. |
| High | Menu logout: log out from inventory and verify the login screen returns; verify a protected inventory URL cannot be used without signing in. | Session termination and route protection are security-adjacent functional expectations and deterministic to check. |
| Medium | Product detail consistency: open a product and compare its name, price, and image with the corresponding listing item; add/remove from the detail page. | The existing flow uses a detail page to add a second item but does not assert that the detail data matches the listing. |
| Medium | Checkout cancel/back behavior: return from checkout information or overview to the prior page and confirm cart contents remain unchanged. | Navigation and state retention are common regressions that the happy path does not cover. |
| Medium | API contract and critical endpoint checks, if an application API is available. | Validate status codes, response schemas, required fields, and important business rules directly at the service boundary. These checks are usually faster and more diagnostic than UI tests. Sauce Demo is currently exercised here as a browser-only target; add API tests only if a supported endpoint and stable test environment are available. |
| Low to Medium | Visual regression checks for stable pages and key states. | Screenshot comparisons can automatically flag unintended layout changes on the inventory, cart, and checkout pages. Keep baselines narrow and review diffs, since dynamic content, rendering differences, and intentional design changes can create noise. |
| Low to Medium | Responsive layout checks at representative viewport sizes. | Add browser assertions for overflow, visibility, and key interactions at phone/tablet widths. This is feasible with Playwright even though mobile projects are currently disabled; real-device touch behavior still needs separate review. |

## Difficult to Automate Reliably

These are not necessarily manual-only. Automate deterministic contracts and repeatable outcomes; use manual or controlled-environment checks where external conditions, human judgment, or real-world devices determine the result.

| Test area | What to automate | Why manual or controlled checks are still needed |
| --- | --- | --- |
| Third-party integrations (for example, payment, email, identity, or shipping providers, if present) | Use provider sandboxes, contract tests, or controlled stubs to verify request/response mapping and failure handling. | Live provider availability, credentials, rate limits, test data, and side effects make end-to-end runs unreliable. Confirm the real provider workflow periodically in a sandbox; avoid making normal CI depend on a live transaction or message delivery. Sauce Demo's checkout is simulated, so this is not a currently observed integration in this target. |
| Accessibility with assistive technology | Automate semantic/accessibility-tree assertions, keyboard paths, and rule-based scans. | Manually check screen-reader announcements, focus order, and whether tasks are understandable with keyboard and assistive technology; tools cannot fully judge usability. |

## In Practice

Automate a check when the expected result is clear and the same steps should produce the same outcome every time. For third-party services, use a sandbox or a stub in regular test runs so a provider outage or rate limit does not fail the whole suite. Keep a separate manual check for the real service, and turn any repeatable issue found there into an automated regression test.