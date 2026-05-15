# EcoConnect Backend

Express + MongoDB API for EcoConnect.

## Models

- `User`
- `Industry`
- `WasteRequest`
- `WasteCategory`
- `PollutionStatistic`

## Main API routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/categories`
- `POST /api/ml/classify`
- `GET /api/industries/nearby`
- `GET /api/industries/:industryId`
- `POST /api/requests`
- `GET /api/requests/my`
- `GET /api/requests/industry`
- `GET /api/requests/:requestId`
- `PATCH /api/requests/:requestId/status`
- `PATCH /api/requests/:requestId/complete`
- `GET /api/dashboard/user`
- `GET /api/dashboard/industry`

## Status tracking

The mobile app polls `GET /api/requests/:requestId` every few seconds to reflect request acceptance, rejection, and completion.
