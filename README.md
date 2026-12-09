**VOYAGO – Bus Booking Management System**

A full-stack Bus Travel Booking Management System developed using Spring Boot, Spring Data JPA, MySQL, HTML5, CSS3, Bootstrap 5 and JavaScript.

The application allows users to create, view, search, update and cancel bus bookings through a responsive web interface.

Live Application

**Live URL: https://voyago-bus-booking-system-production-49eb2a73.up.railway.app/**

**Project Overview**

VOYAGO simplifies the bus booking process by providing an interactive dashboard to manage passenger bookings and seat availability.

Main Features

Add new bus bookings.

View all available bookings.

Search bookings by source and destination.

Filter bookings by travel date.

Search bookings by passenger name.

Update existing booking details.

Cancel bookings.

Check available seats for a particular bus and travel date.

Generate booking reports.

Automatically calculate ticket fare using the route distance.

Validate booking details before saving.

Technologies Used

Technology

Purpose

HTML5

Creates the webpage structure

CSS3

Styles the application

Bootstrap 5

Responsive UI components and layout

JavaScript

Handles user interactions and API requests

Java

Backend programming language

Spring Boot

Develops REST APIs

Spring Data JPA

Database operations

Hibernate

Object-relational mapping

MySQL

Stores booking information

Maven

Project build and dependency management

Railway

Cloud deployment

Git & GitHub

Version control and source code hosting

System Architecture

The project follows a layered Spring Boot architecture.
```text

          USER
            |
            v
     FRONTEND LAYER
   HTML + CSS + Bootstrap
        JavaScript
            |
            | REST API / JSON
            v
    CONTROLLER LAYER
  BusBookingController
            |
            v
     SERVICE LAYER
  BusBookingService
  BusBookingServiceImpl
            |
            v
   REPOSITORY LAYER
      BusRepository
            |
            v
      MYSQL DATABASE
       BusBookings
```

**Prject Flowchart**
```text

bus-booking-management/
│
├── docs/
│   └── screenshots/
│       ├── Dashboard.png
│       ├── NewBooking.png
│       ├── AllBookings.png
│       ├── SeatAvailability.png
│       └── Reports.png
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/busbooking/management/
│   │   │       │
│   │   │       ├── BusBookingManagementApplication.java
│   │   │       │
│   │   │       ├── controller/
│   │   │       │   └── BusBookingController.java
│   │   │       │
│   │   │       ├── dto/
│   │   │       │   └── BusBookingDTO.java
│   │   │       │
│   │   │       ├── entity/
│   │   │       │   └── BusBooking.java
│   │   │       │
│   │   │       ├── exception/
│   │   │       │   └── GlobalExceptionHandler.java
│   │   │       │
│   │   │       ├── repository/
│   │   │       │   └── BusRepository.java
│   │   │       │
│   │   │       └── service/
│   │   │           ├── BusBookingService.java
│   │   │           └── BusBookingServiceImpl.java
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── css/
│   │       │   │   └── style.css
│   │       │   │
│   │       │   ├── js/
│   │       │   │   └── app.js
│   │       │   │
│   │       │   └── index.html
│   │       │
│   │       ├── templates/
│   │       └── application.properties
│   │
│   └── test/
│       └── java/
│
├── .mvn/
├── .gitignore
├── .gitattributes
├── HELP.md
├── mvnw
├── mvnw.cmd
├── pom.xml
├── README.md
└── VOYAGO-Flowchart.md

### **API Endpoints**

**Base URL:** `/api/v1/hall-bookings`

| HTTP Method | Endpoint                                 | Description                |
| ----------- | ---------------------------------------- | -------------------------- |
| GET         | `/api/v1/hall-bookings`                  | Retrieve all bookings      |
| GET         | `/api/v1/hall-bookings/{id}`             | Retrieve a booking by ID   |
| POST        | `/api/v1/hall-bookings`                  | Add a new booking          |
| PUT         | `/api/v1/hall-bookings/{id}`             | Update a booking           |
| DELETE      | `/api/v1/hall-bookings/{id}`             | Delete a booking           |
| GET         | `/api/v1/hall-bookings/reports/dates`    | Generate date range report |
| GET         | `/api/v1/hall-bookings/reports/capacity` | Generate capacity report   |
| GET         | `/api/v1/hall-bookings/reports/status`   | Generate status report     |


Backend Package Structure


**OUTPUT**
<img width="1056" height="417" alt="Screenshot 2026-12-08 145704" src="https://github.com/user-attachments/assets/f885938a-5a13-423c-b342-4749d770db10" />  

<img width="1636" height="873" alt="Screenshot 2026-12-08 145714" src="https://github.com/user-attachments/assets/e5374e35-9a32-4f81-8ef5-1947211647f6" />  


<img width="1917" height="967" alt="Screenshot 2026-12-08 151005" src="https://github.com/user-attachments/assets/1f3e8ba5-1129-44ce-a380-666ba470d8f3" />  

<img width="1917" height="891" alt="Screenshot 2026-12-08 151027" src="https://github.com/user-attachments/assets/292370bf-500c-41a3-ae38-a654686c0bc5" />  

<img width="1917" height="791" alt="Screenshot 2026-12-08 151045" src="https://github.com/user-attachments/assets/e7b3705b-0fa0-4cff-93a2-3ca1140de069" />  

<img width="1912" height="961" alt="Screenshot 2026-12-08 151105" src="https://github.com/user-attachments/assets/4cd83c04-2181-42e4-857b-1adaabfb5663" />





