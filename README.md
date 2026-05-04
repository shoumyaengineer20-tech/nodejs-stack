# Transaction Service (Node.js + TypeScript)

## Overview

This service acts as a **transaction processing gateway** for multiple external entities:

* EGP
* IND
* ENBD

Each entity sends a transaction request payload to this service. The service validates, transforms, and processes the request before forwarding it to downstream systems.

The system is built using:

* Node.js
* TypeScript
* Express.js
* Middleware-based architecture
* Centralized error handling

---

## Architecture Flow

Entity (EGP / IND / ENBD)
|
v
API Gateway (Express Routes)
|
v
Middleware Layer

* Header validation
* Authentication validation
* Request logging
  |
  v
  Controller Layer
  |
  v
  Service Layer
* Business logic
* Payload transformation per entity
  |
  v
  External API / Downstream System

---

## Supported Entities

### EGP Payload

```json
{
  "egpRef": "EGP123",
  "amount": 1000,
  "currency": "AED"
}
```

### IND Payload

```json
{
  "indTransactionId": "IND987",
  "value": 5000,
  "currencyCode": "INR"
}
```

### ENBD Payload

```json
{
  "reference": "ENBD555",
  "totalAmount": 750,
  "currency": "AED"
}
```

---

## API Endpoints

### Create Transaction

```
POST /api/v1/transaction/create
```

### Required Headers

```
channelId: EGP | IND | ENBD
uniqueReferenceCode: string
timestamp: ISO string
authorization: Bearer token
```

---

## Middleware Flow

### 1. Header Validation Middleware

Validates required headers:

* channelId
* uniqueReferenceCode
* timestamp

### 2. Authentication Middleware

Validates JWT token or API key.

### 3. Logging Middleware

Captures request metadata:

* Request ID
* Headers
* Payload
* Response time

---

## Example Middleware (TypeScript)

```ts
export const headerValidator = (req, res, next) => {
  const { channelid, uniquereferencecode, timestamp } = req.headers;

  if (!channelid || !uniquereferencecode || !timestamp) {
    return res.status(400).json({
      error: "Missing required headers"
    });
  }

  next();
};
```

---

## Project Structure

```
src/
 ├── routes/
 │    └── transaction.routes.ts
 ├── controllers/
 │    └── transaction.controller.ts
 ├── services/
 │    └── transaction.service.ts
 ├── middlewares/
 │    ├── auth.middleware.ts
 │    ├── header.middleware.ts
 │    └── logger.middleware.ts
 ├── utils/
 │    └── error.handler.ts
 └── app.ts
```

---

## Controller Example

```ts
export const createTransaction = async (req, res, next) => {
  try {
    const channelId = req.headers.channelid as string;

    const result = await transactionService.processTransaction(
      channelId,
      req.body
    );

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};
```

---

## Service Layer Logic

```ts
class TransactionService {
  async processTransaction(channelId: string, payload: any) {
    switch (channelId) {
      case "EGP":
        return this.handleEGP(payload);

      case "IND":
        return this.handleIND(payload);

      case "ENBD":
        return this.handleENBD(payload);

      default:
        throw new Error("Unsupported channel");
    }
  }

  private handleEGP(payload: any) {
    return {
      ref: payload.egpRef,
      amount: payload.amount
    };
  }

  private handleIND(payload: any) {
    return {
      ref: payload.indTransactionId,
      amount: payload.value
    };
  }

  private handleENBD(payload: any) {
    return {
      ref: payload.reference,
      amount: payload.totalAmount
    };
  }
}
```

---

## Error Handling

```ts
export const errorHandler = (err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
};
```

---

## Key Features

* Multi-entity transaction processing
* Middleware-based validation pipeline
* Clean separation of controller/service layers
* Centralized error handling
* Extensible architecture for new entities

---

## Adding a New Entity

To add a new entity:

1. Update `channelId` validation
2. Add transformation logic in service layer
3. Add request schema validation
4. Add test coverage

---

## Future Enhancements

* Kafka-based async processing
* Redis caching for idempotency
* OpenAPI (Swagger) documentation
* Rate limiting per entity
* Distributed tracing (OpenTelemetry)

---

## Author

Built as a scalable backend template for enterprise transaction processing systems.
