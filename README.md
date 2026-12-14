# ☁️ AWS Elastic Beanstalk with Amazon RDS and EC2

<p align="center">
  <b>🚀 Cloud Computing Project | AWS | Node.js | SQL Server</b>
</p>

---

## 📌 About the Project

This project demonstrates how to deploy a Node.js web application using **AWS Elastic Beanstalk**, connect it to an **Amazon RDS database**, and access the same database from an external **Amazon EC2 instance**.

The main objective is to understand AWS cloud services, database connectivity, security groups, and application deployment.

## 🎯 Project Objectives

- ☁️ Create and configure an Amazon RDS database.
- 💻 Launch an EC2 instance to access the database.
- 🔗 Establish connectivity between EC2 and RDS.
- 🗄️ Create a database named `MyProjectDB`.
- 📋 Create a `Students` table and insert sample records.
- 🚀 Deploy a Node.js application using Elastic Beanstalk.
- 🌐 Connect the deployed web application to RDS.
- ✅ Display database records on the web application.

## 🛠️ AWS Services & Technologies Used

| Service / Technology | Purpose |
|---|---|
| Amazon EC2 | Accessing the RDS database |
| Amazon RDS | Managed SQL Server database |
| AWS Elastic Beanstalk | Application deployment |
| Amazon VPC | Network configuration |
| Security Groups | Controlling database access |
| Node.js | Backend application |
| SQL Server | Database management |

## 🏗️ Project Architecture

```text
             🌐 User / Web Browser
                      |
                      v
          AWS Elastic Beanstalk
              (Node.js App)
                      |
                      v
              Amazon RDS
             (SQL Server)
                      ^
                      |
                 Amazon EC2
               (SQL Client)
```

## 🗄️ Database Configuration

**Database Name:** `MyProjectDB`

**Table Name:** `Students`

**Table Structure:**

| Column Name | Data Type |
|---|---|
| StudentID | INT |
| StudentName | VARCHAR(100) |
| Email | VARCHAR(100) |

**Sample Record:**

| StudentID | StudentName | Email |
|---|---|---|
| 1 | Tanmay | tanmay12@gmail.com |

## 💻 Application Details

A Node.js web application was deployed on AWS Elastic Beanstalk.

The application uses environment variables to configure the database connection:

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`

The application connects to the Amazon RDS SQL Server database and retrieves student records from the `Students` table.

## 📸 Project Screenshots

Screenshots of the project setup and successful execution are available in the `screenshots` folder.

They include:

1. Amazon RDS database configuration.
2. EC2 instance details.
3. EC2 to RDS database connectivity and Students table output.
4. Security Group configuration.
5. Elastic Beanstalk environment details.
6. Environment properties configuration.
7. Final deployed web application output.

## ✅ Final Project Result

Successfully completed the following:

- ✅ Created an Amazon RDS SQL Server database.
- ✅ Connected an EC2 instance to RDS.
- ✅ Created and populated the Students table.
- ✅ Deployed a Node.js application using Elastic Beanstalk.
- ✅ Successfully connected the web application to RDS.
- ✅ Displayed database records on the deployed website.

## 🔐 Security Considerations

- Database credentials are not included in this repository.
- Database access is controlled through Security Groups.
- Environment variables are used for database configuration.
- Sensitive information such as passwords and AWS credentials should never be uploaded to GitHub.

## 📂 Project Structure

```text
AWS-ElasticBeanstalk-RDS-Project/
│
├── screenshots/
│
├── application/
│
└── README.md
```

## 👩‍💻 Author

**Tanmay Hatgaonkar**

🎓 Computer Science Graduate

☁️ Interested in AWS Cloud Computing and DevOps

---

⭐ *This project helped me gain practical knowledge of AWS services, cloud deployment, database connectivity, and application integration.*

