# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Customers are the primary audience. They use the portal to review account information and activity, estimate loan eligibility, and request banking services. Staff are a secondary audience who review and update customer service requests.

## Product Purpose

SmartBank BFSI Portal is an educational banking-services prototype that demonstrates customer self-service and staff operations using fictional customer and financial data.

## Positioning

The portal presents both customer-facing service workflows and the staff workflow that handles customer requests in one role-based educational simulation.

## Capabilities and Constraints

- Customer workflows include account balances, transaction search and CSV export, indicative loan eligibility and EMI estimation, and service requests.
- Staff can review service requests and update their statuses.
- Financial and customer data is fictional; loan calculations and eligibility are indicative simulations, not financial decisions.
- Preserve the existing roles, routes, controls, workflows, and educational disclaimer when changing the visual design.

## Brand Commitments

- Product name: SmartBank BFSI Portal.
- Customer experience leads the first impression; staff operations remain part of the same portal.

## Evidence on Hand

- Existing React/Vite application and route components in `src/`.
- The shared layout and customer/staff workflows are implemented in `src/components/` and `src/pages/`.
- The application displays an educational-prototype disclaimer in `src/components/Layout.jsx`.

## Product Principles

- Make customer self-service easy to scan and act on.
- Keep operational status and next steps clear for both customers and staff.
- Make the synthetic, educational nature of financial information unmistakable.
