# Mini CRM — Client Lead Management System

A lightweight, full-stack **Client Lead Management System** built with the MERN stack. Mini CRM helps businesses manage website leads from a centralized dashboard, track their progress through a sales pipeline, record follow-up notes, and monitor conversion performance.

The system includes secure admin authentication, lead management, search and filtering, status tracking, analytics, and a public contact-form API for automatically receiving leads from external websites.

---

## 🚀 Key Features

### 🔐 Secure Admin Authentication

* JWT-based authentication
* Protected admin dashboard
* Passwords securely hashed using `bcryptjs`
* Unauthorized users cannot access lead management APIs

### 👥 Lead Management

* View all leads from a centralized dashboard
* Add leads manually
* View detailed lead information
* Update lead information and status
* Delete leads when required
* Track lead source and received date

### 📊 Lead Pipeline

Leads can be moved through the following stages:

**New → Contacted → Converted / Lost**

| Status        | Description                                           |
| ------------- | ----------------------------------------------------- |
| **New**       | Lead has been received but no follow-up has been made |
| **Contacted** | An administrator has contacted the lead               |
| **Converted** | Lead successfully became a client                     |
| **Lost**      | Lead did not convert or became inactive               |

Each lead includes a visual pipeline tracker to make its current stage easy to identify.

### 📝 Follow-Up Notes

* Add notes to individual leads
* Automatically record note timestamps
* Delete notes when required
* Maintain a history of follow-up activity

### 🔎 Search & Filtering

* Search leads by name, email, or source
* Filter leads by status
* Quickly identify leads that require follow-up

### 📈 Dashboard Analytics

The dashboard provides quick insights including:

* Total number of leads
* New leads
* Contacted leads
* Converted leads
* Lost leads
* Overall conversion rate

**Conversion Rate = Converted Leads ÷ Total Leads × 100**

### 🌐 Public Lead Intake API

External websites can submit contact-form enquiries directly to the CRM using:

`POST /api/public/contact`

Example request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "message": "I would like to know more about your services."
}
```

Public users do not require admin authentication. Submitted leads automatically appear in the dashboard with the status **New**.

---

## 🖥️ Screenshots

### Dashboard

The main dashboard provides an overview of lead statistics, search and filtering tools, and the complete lead pipeline.

<img width="1470" height="839" alt="Screenshot 2026-08-18 at 9 07 39 PM" src="https://github.com/user-attachments/assets/cb2901cf-abb7-413d-8ecb-0e73b3620f80" />


### Add Lead

Administrators can manually create leads received through channels such as phone calls, email, or other sources.

<img width="1466" height="837" alt="Screenshot 2026-08-18 at 9 08 14 PM" src="https://github.com/user-attachments/assets/039e293f-9ffe-4b82-9b07-679ef1e731fb" />

### Status Filtering

Leads can be filtered according to their current pipeline stage.

<img width="1470" height="837" alt="Screenshot 2026-08-18 at 9 08 42 PM" src="https://github.com/user-attachments/assets/251a9328-988b-4572-a4f4-09f063bfc470" />


---

## 🏗️ Project Architecture

```text
mini-crm/
│
├── screenshots/
│   ├── dashboard.png
│   ├── add-lead-modal.png
│   └── status-filter.png
│
├── backend/
│   ├── models/
│   │   ├── Lead.js
│   │   └── Admin.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   └── leads.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── server.js
│   └── seed.js
│
└── frontend/
    └── src/
        ├── pages/
        │   ├── Login.jsx
        │   └── Dashboard.jsx
        │
        ├── components/
        │   ├── LeadTable
        │   ├── LeadDrawer
        │   ├── StatsBar
        │   ├── NewLeadModal
        │   └── PipelineTrack
        │
        ├── api.js
        └── AuthContext.jsx
```

---

## 🛠️ Tech Stack

### Frontend

* **React 18**
* **Vite**
* **React Router**
* **Axios**

### Backend

* **Node.js**
* **Express.js**
* **JWT Authentication**
* **bcryptjs**

### Database

* **MongoDB**
* **Mongoose**

---

## ⚙️ Getting Started

### Prerequisites

Make sure the following are installed:

* **Node.js v18+**
* **MongoDB**, either:

  * MongoDB Community Server running locally, or
  * A MongoDB Atlas cluster

---

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd mini-crm
```

---

### 2. Configure the Backend

```bash
cd backend
npm install
cp .env.example .env
```

Configure the `.env` file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/mini-crm
JWT_SECRET=your_long_random_secret
PORT=5000

ADMIN_EMAIL=admin@minicrm.com
ADMIN_PASSWORD=admin123
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

---

### 3. Create the Admin Account

Run the seed script to create the initial administrator and sample leads:

```bash
npm run seed
```

---

### 4. Start the Backend

For development:

```bash
npm run dev
```

Or run normally:

```bash
npm start
```

The backend will run at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

---

### 5. Configure the Frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

---

### 6. Start the Frontend

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

Log in using the administrator credentials configured in the backend `.env` file.

---

## 🔌 API Reference

| Method   | Endpoint                       | Authentication | Description                      |
| -------- | ------------------------------ | -------------- | -------------------------------- |
| `POST`   | `/api/public/contact`          | Public         | Submit a website contact enquiry |
| `POST`   | `/api/auth/login`              | Public         | Authenticate administrator       |
| `GET`    | `/api/leads`                   | Admin          | Retrieve leads                   |
| `GET`    | `/api/leads/stats/summary`     | Admin          | Retrieve dashboard statistics    |
| `GET`    | `/api/leads/:id`               | Admin          | Retrieve a specific lead         |
| `POST`   | `/api/leads`                   | Admin          | Create a lead manually           |
| `PATCH`  | `/api/leads/:id`               | Admin          | Update lead information/status   |
| `POST`   | `/api/leads/:id/notes`         | Admin          | Add a follow-up note             |
| `DELETE` | `/api/leads/:id/notes/:noteId` | Admin          | Delete a note                    |
| `DELETE` | `/api/leads/:id`               | Admin          | Delete a lead                    |

### Lead Filtering

The lead listing endpoint supports query parameters such as:

```text
/api/leads?status=new
/api/leads?search=john
/api/leads?source=website
```

---

## 🔒 Security

The application follows basic security practices for protecting administrator and lead data:

* JWT-based authentication
* Protected admin routes
* Password hashing using `bcryptjs`
* Environment variables for sensitive configuration
* `.env` files excluded from version control
* Separate public and authenticated API endpoints
* Automatic timestamps for leads and notes

> **Important:** For production deployment, use a strong randomly generated `JWT_SECRET`, secure cookies/token storage where appropriate, HTTPS, rate limiting, input validation, and restricted MongoDB access.

---

## 📊 Database Models

### Admin

Stores administrator authentication information.

```text
Admin
├── email
├── password
└── timestamps
```

Passwords are stored as secure bcrypt hashes rather than plain text.

### Lead

Stores customer enquiry and pipeline information.

```text
Lead
├── name
├── email
├── phone
├── message
├── source
├── status
├── notes[]
└── timestamps
```

Supported lead statuses:

```text
new
contacted
converted
lost
```

---

## 🔄 Lead Management Workflow

```text
Website Contact Form
        │
        ▼
POST /api/public/contact
        │
        ▼
     MongoDB
        │
        ▼
   New Lead
        │
        ▼
     Contacted
      /     \
     ▼       ▼
Converted   Lost
```

This workflow allows businesses to manage the complete journey of a potential customer from initial enquiry to final outcome.

---

## 🎯 Use Cases

Mini CRM can be used by:

* Small businesses
* Freelancers
* Agencies
* Service-based businesses
* Startup teams
* Sales teams
* Websites with enquiry/contact forms

It is particularly useful for businesses that need a simple alternative to large and complex CRM platforms.

---

## 🔮 Future Improvements

Potential future enhancements include:

* Email notifications for new leads
* Role-based access control
* Lead assignment to multiple administrators
* Advanced analytics and charts
* CSV/Excel lead export
* Pagination
* Automated follow-up reminders
* Email integration
* WhatsApp integration
* Activity history and audit logs
* Deployment with Docker
* Cloud deployment using services such as Vercel, Render, or AWS

---

## 📌 Project Highlights

This project demonstrates practical implementation of:

* Full-stack MERN development
* REST API design
* MongoDB database management
* JWT authentication
* Password hashing
* Protected API routes
* React state management
* Axios API integration
* CRUD operations
* Search and filtering
* Dashboard analytics
* External API integration
* Environment-based configuration

---

## 👩‍💻 Author

**Samvritha Lathish**

B.Tech CSE (AI & ML)
SRM Institute of Science and Technology

---

## 📄 License

This project is intended for educational and portfolio purposes.
