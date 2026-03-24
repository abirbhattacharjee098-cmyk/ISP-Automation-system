# API Documentation

## Authentication Endpoints
`POST /api/auth/login` - Returns JWT Token

## Customer Endpoints
`GET /api/customers` - Fetch all customers
`GET /api/customers/{id}` - Fetch single customer
`POST /api/customers/plan/{planId}` - Create customer and assign to plan
`PUT /api/customers/{id}` - Update customer
`PUT /api/customers/{customerId}/plan/{planId}` - Reassign customer to plan

## Plan Endpoints
`GET /api/plans` - Get all plans
`GET /api/plans/active` - Get active plans only
`POST /api/plans` - Create a new plan
`PUT /api/plans/{id}` - Update a plan

## Billing Endpoints
`GET /api/bills` - Fetch all generated bills
`GET /api/bills/customer/{customerId}` - Fetch bills for specific customer
`POST /api/bills/{billId}/pay` - Mark an unpaid bill as PAID

## Complaint Endpoints
`GET /api/complaints` - Fetch all complaints
`POST /api/complaints/customer/{customerId}` - Register a complaint
`PUT /api/complaints/{id}/resolve` - Mark complaint as RESOLVED
