generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

enum Role {
  SUPER_ADMIN
  ACCOMMODATION_ADMIN
  FINANCE
  VIEWER
  SELF_BOOKING_USER
}

enum ApartmentStatus {
  AVAILABLE
  OPTIONED
  CONFIRMED
  BOOKED
  UNAVAILABLE
  UNDER_MAINTENANCE
  HIDDEN
  CANCELLED
}

enum RequestStatus {
  SUBMITTED
  PENDING_REVIEW
  APPROVED
  REJECTED
  MORE_INFORMATION_NEEDED
  CANCELLED
}

enum BookingStatus {
  DRAFT
  PENDING_APPROVAL
  CONFIRMED
  OPTIONED
  CHECKED_IN
  CHECKED_OUT
  CANCELLED
  REJECTED
  NO_SHOW
}

enum AuditSource {
  MANUAL_BACKEND_EDIT
  EXCEL_IMPORT
  SELF_BOOKING_REQUEST
  CALENDAR_EDIT
  ALLOTMENT_EDIT
  SYSTEM
}

model User {
  id           String   @id @default(cuid())
  email        String   @unique
  passwordHash String
  name         String?
  role         Role     @default(SUPER_ADMIN)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Apartment {
  id                 String          @id @default(cuid())
  code               String          @unique
  name               String
  address            String?
  area               String
  zone               String?
  type               String?
  bedrooms           Int?
  bathrooms          Int?
  bedSpaces          Int?
  maxOccupancy       Int?
  ownerAgency        String?
  contactPerson      String?
  contactEmail       String?
  contactPhone       String?
  monthlyCost        Float?
  nightlyCost        Float?
  securityDeposit    Float?
  cleaningCost       Float?
  utilitiesCost      Float?
  agencyCommission   Float?
  wifiIncluded       Boolean         @default(false)
  parkingIncluded    Boolean         @default(false)
  cleaningIncluded   Boolean         @default(false)
  contractStart      DateTime?
  contractEnd        DateTime?
  status             ApartmentStatus @default(AVAILABLE)
  visibleSelfBooking Boolean         @default(true)
  internalNotes      String?
  userNotes          String?
  mapsLink           String?
  createdAt          DateTime        @default(now())
  updatedAt          DateTime        @updatedAt

  bookingRequests    BookingRequest[]
  bookings           Booking[]
}

model BookingRequest {
  id              String        @id @default(cuid())
  firstName       String
  lastName        String
  email           String
  phone           String?
  roleDepartment  String?
  teamCompany     String?
  guests          Int
  apartmentId     String
  apartment       Apartment     @relation(fields: [apartmentId], references: [id])
  checkIn         DateTime
  checkOut        DateTime
  arrivalTime     String?
  departureTime   String?
  specialRequests String?
  privacyConsent  Boolean       @default(false)
  status          RequestStatus @default(SUBMITTED)
  adminNotes      String?
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt

  booking         Booking?
}

model Booking {
  id               String        @id @default(cuid())
  bookingRequestId String?       @unique
  bookingRequest   BookingRequest? @relation(fields: [bookingRequestId], references: [id])
  apartmentId      String
  apartment        Apartment     @relation(fields: [apartmentId], references: [id])
  guestName        String
  guestEmail       String?
  guests           Int
  checkIn          DateTime
  checkOut         DateTime
  status           BookingStatus @default(CONFIRMED)
  source           String        @default("booking_request")
  notes            String?
  createdAt        DateTime      @default(now())
  updatedAt        DateTime      @updatedAt
}

model ImportExportLog {
  id        String   @id @default(cuid())
  type      String
  fileName  String?
  status    String
  details   String?
  createdAt DateTime @default(now())
}

model AuditLog {
  id            String      @id @default(cuid())
  userEmail     String?
  section       String
  actionType    String
  recordId      String?
  previousValue String?
  newValue      String?
  source        AuditSource @default(SYSTEM)
  createdAt     DateTime    @default(now())
}

model EmailTemplate {
  id        String   @id @default(cuid())
  key       String   @unique
  subject   String
  body      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
