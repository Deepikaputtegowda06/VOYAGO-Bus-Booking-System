**VOYAGO – Bus Booking Management System**

A full-stack Bus Travel Booking Management System developed using Spring Boot, Spring Data JPA, MySQL, HTML5, CSS3, Bootstrap 5 and JavaScript.

The application allows users to create, view, search, update and cancel bus bookings through a responsive web interface.

Live Application

**Live URL: https://voyago-bus-booking-system-production-b0172599.up.railway.app/**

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

```
Backend Package Structure


**OUTPUT**
https://github.com/Deepikaputtegowda06/VOYAGO-Bus-Booking-System/blob/main/Screenshot%202026-12-01%20145705.png   

http://github.com/Deepikaputtegowda06/VOYAGO-Bus-Booking-System/blob/main/Screenshot%202026-12-01%20145805.png  

https://github.com/Deepikaputtegowda06/VOYAGO-Bus-Booking-System/blob/main/Screenshot%202026-12-01%20145821.png  

https://github.com/Deepikaputtegowda06/VOYAGO-Bus-Booking-System/blob/main/Screenshot%202026-12-01%20145837.png  

https://github.com/Deepikaputtegowda06/VOYAGO-Bus-Booking-System/blob/main/Screenshot%202026-12-01%20145855.png  
