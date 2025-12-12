\# Date Change Request Reusable Element \- Design Documentation

\#\# 1\. Overview

This document provides a comprehensive analysis of the “date-change-requests” reusable element in Bubble. This element allows hosts and guests to request changes to lease dates, including adding dates, removing dates, and swapping dates (removing one and adding a new one).

\#\# 2\. Element Structure

\#\#\# 2.1 Main Container

- \*\*Element Type:\*\* Popup  
- \- \*\*Type of Content:\*\* Bookings \- Leases  
- \- \*\*Border Style:\*\* Dotted, Width: 1px, Color: \#686B6B, Roundness: 10  
- \- \*\*Shadow:\*\* None

\#\#\# 2.2 Primary Groups (Layers)

\#\#\#\# G: Calendar config

- \*\*Type of Content:\*\* Listing  
- \- \*\*Data Source:\*\* Parent group’s Bookings \- Leases’s Listing  
- \- \*\*Background:\*\* Flat color, \#FFFFFF (white)  
- \- \*\*Border:\*\* None, Roundness: 5  
- \- \*\*Shadow:\*\* Outset, Horizontal: 0, Vertical: 2, Blur: 4  
- \- \*\*Conditionals:\*\*  
-   1\. When Group is visible → Border style: None  
-   2\. When request created? Is yes → Visible  
-   3\. When request to manage is not empty → Visible  
-   4\. When section is reputation → Visible

\#\#\#\# G: left side calendar and titles

- \*\*Type of Content:\*\* Listing  
- \- \*\*Data Source:\*\* Parent group’s Listing  
- \- \*\*Layout:\*\* Column  
- \- \*\*Width:\*\* 45% \- inf  
- \- \*\*Conditionals:\*\*  
-   1\. When page width \< 900 → Max/Min width: 100%  
-   2\. When Step date change request creation is not 1 AND page width \< 900 → Visible

\#\#\#\# G: right side date available and titles

- \*\*Type of Content:\*\* Listing  
- \- \*\*Data Source:\*\* Parent group’s Listing  
- \- \*\*Background:\*\* Flat color, \#FFFFFF  
- \- \*\*Width:\*\* 45% \- inf

\#\#\#\# G: manage request accept decline

- \*\*Type of Content:\*\* Date Change Request  
- \- \*\*Data Source:\*\* date-change-requests’s request to manage  
- \- \*\*Background:\*\* Flat color, \#FFFFFF  
- \- \*\*Border:\*\* None, Roundness: 16  
- \- \*\*Shadow:\*\* Outset, Horizontal: 0, Vertical: 2  
- \- \*\*Conditionals:\*\*  
-   1\. When request to manage is empty → NOT Visible  
-   2\. When section is reputation → NOT Visible

\#\#\#\# G: message of success request created

- Shows after successful request creation  
- \- \*\*Conditionals:\*\*  
-   1\. When request created? Is no → NOT Visible  
-   2\. When request created? Is yes → Visible ✓  
-   3\. When request to manage is not empty → NOT Visible  
-   4\. When section is reputation → NOT Visible  
-   5\. When page width \< 900 → Max width: 90%

\#\#\#\# G: ability to disallow requests creation

- Appears when host rejects too many requests  
- \- \*\*Conditionals:\*\*  
-   1\. When section is disable-request-creation → Visible ✓  
-   2\. When section is NOT disable-request-creation → NOT Visible

\#\#\#\# G: overall score (Host Score)

- \*\*Type of Content:\*\* Bookings \- Leases  
- \- \*\*Data Source:\*\* Parent group’s Bookings \- Leases  
- \- \*\*Background:\*\* Flat color, \#FFFFFF (Primary contrast)  
- \- \*\*Border:\*\* None, Roundness: 5  
- \- \*\*Shadow:\*\* Outset, Horizontal: 0, Vertical: 2, Blur: 4  
- \- \*\*Conditionals:\*\*  
-   1\. When section is NOT reputation → NOT Visible  
-   2\. When page width \< 900 → Max width: 95%, Min width: 90%

\#\# 3\. Typography Specifications

\#\#\# 3.1 Main Title (“Request Changes”)

- \*\*Font:\*\* Lato  
- \- \*\*Weight:\*\* 400  
- \- \*\*Size:\*\* 25px  
- \- \*\*Color:\*\* \#000000 (Heading Color)  
- \- \*\*Line Spacing:\*\* 1  
- \- \*\*Center Vertically:\*\* Yes

\#\#\# 3.2 Subtitle/Instructions

- \*\*Font:\*\* Lato  
- \- \*\*Weight:\*\* 400  
- \- \*\*Size:\*\* 17px  
- \- \*\*Color:\*\* \#777777 (Gray)  
- \- \*\*Line Spacing:\*\* 1

\#\#\# 3.3 Section Headers (e.g., “Host Score”)

- Dynamic text styling based on context

\#\# 4\. Button Styles

\#\#\# 4.1 Purple Solid (Primary Action \- Close, Accept)

- \*\*Style Name:\*\* Purple Solid  
- \- \*\*Font:\*\* DM Sans, Weight: 500  
- \- \*\*Size:\*\* 18px  
- \- \*\*Font Color:\*\* \#FCFAFF  
- \- \*\*Background:\*\* Flat color, \#6D31C2  
- \- \*\*Border:\*\* None, Roundness: 8  
- \- \*\*Icon Size:\*\* 24px  
- \- \*\*Icon Color:\*\* Primary contrast (\#FFFFFF)  
- \- \*\*Letter Spacing:\*\* \-0.25

\#\#\# 4.2 Accept Request Button

- \*\*Style:\*\* Green Outline (Overridden)  
- \- \*\*Font:\*\* Inter, Weight: 700  
- \- \*\*Size:\*\* 15px  
- \- \*\*Font Color:\*\* Primary contrast (\#FFFFFF)  
- \- \*\*Background:\*\* Flat color, \#521F93 (darker royal purple)  
- \- \*\*Border:\*\* Solid, Roundness: 20  
- \- \*\*Word Spacing:\*\* 1  
- \- \*\*Letter Spacing:\*\* \-1

\#\#\# 4.3 Decline Request Button

- \*\*Style:\*\* Red Outline (Overridden)  
- \- \*\*Font:\*\* Inter, Weight: 700  
- \- \*\*Size:\*\* 16px  
- \- \*\*Font Color:\*\* Primary contrast (\#FFFFFF)  
- \- \*\*Background:\*\* Flat color, \#C82333 (red)  
- \- \*\*Border:\*\* Solid, Roundness: 20  
- \- \*\*Word Spacing:\*\* 1  
- \- \*\*Letter Spacing:\*\* \-1

\#\# 5\. Color Palette

| Color Name | Hex Code | Usage |  
|------------|----------|-------|  
| White/Primary Contrast | \#FFFFFF | Backgrounds, button text |  
| Dark Gray | \#686B6B | Borders |  
| Light Gray | \#777777 | Subtitle text |  
| Black | \#000000 | Heading text |  
| Purple | \#6D31C2 | Primary buttons (Close) |  
| Dark Purple | \#521F93 | Accept button |  
| Red | \#C82333 | Decline button |  
| Light Purple | \#FCFAFF | Button text on purple |

\#\# 6\. Custom States and Data Flow

\#\#\# 6.1 Key Custom States (on date-change-requests)

- \*\*request created?\*\* \- Boolean indicating if request was successfully created  
- \- \*\*request to manage\*\* \- Date Change Request object for managing incoming requests  
- \- \*\*section\*\* \- Text state controlling which section is displayed:  
-   \- “reputation” \- Shows host score section  
-   \- “disable-request-creation” \- Shows disallow requests section  
-   \- Other values \- Shows calendar configuration  
- \- \*\*Step date change request creation\*\* \- Number tracking multi-step wizard progress

\#\#\# 6.2 Visibility Logic Flow

\`\`\`  
IF request to manage is NOT empty:  
    → Show G: manage request accept decline (request management panel)  
ELSE IF request created? Is yes:  
    → Show G: message of success request created (success message)  
ELSE IF section is “reputation”:  
    → Show G: overall score (host score panel)  
ELSE IF section is “disable-request-creation”:  
    → Show G: ability to disallow requests creation  
ELSE:  
    → Show G: Calendar config (main calendar interface)  
\`\`\`

\#\# 7\. Responsive Behavior

\#\#\# Mobile Breakpoint: 900px

When page width \< 900:

- G: left side calendar and titles → Width: 100%  
- \- G: message of success request created → Max width: 90%  
- \- G: overall score → Max width: 95%, Min width: 90%  
- \- G: left side calendar and titles (when NOT step 1\) → Toggle visibility

\#\# 8\. Reusable Sub-elements

\#\#\# 8.1 leases-date-request-calendar-NEW

- \*\*Purpose:\*\* Calendar component for date selection  
- \- \*\*Data Source:\*\* Parent group’s Listing  
- \- \*\*Width:\*\* 0px \- 453px  
- \- \*\*Height:\*\* 0px \- inf

\#\#\# 8.2 ZEP-leases-date-request…

- Zeroqode Element Pack integration

\#\# 9\. Key UI Components

\#\#\# 9.1 Request Type Selector

- Three options: “Add dates”, “Remove dates”, “Swap dates”  
- \- Radio button style circles (unfilled when unselected)  
- \- Labels below each option

\#\#\# 9.2 Calendar Legend

- \*\*Available Nights\*\* \- M indicator  
- \- \*\*Lease Nights\*\* \- M indicator (purple)  
- \- \*\*Blocked Manually\*\* \- M indicator  
- \- \*\*Night Not Available\*\* \- M indicator  
- \- \*\*Move-Out\*\* \- M indicator (purple)  
- \- \*\*Move-In\*\* \- M indicator (purple)

\#\#\# 9.3 Right Panel Content (G: right side)  
Shows based on selected dates:

- “Select a day on the calendar to request changes” \- Default state  
- \- Date to add/remove information  
- \- Swap instructions when applicable  
- \- Message input field (optional)  
- \- Buy/Sell pricing information

\#\#\# 9.4 Success Message Card

- Checkmark icon (green circle)  
- \- “Request Processed\!” title  
- \- Dynamic success message text  
- \- “Close” button (Purple Solid style)  
- \- “Back to Calendar” link

\#\#\# 9.5 Request Management Panel

- Type of Request header with status badge  
- \- Expiration date display  
- \- User profile information  
- \- Date change details (Add/Remove)  
- \- Pricing information  
- \- Message from requester  
- \- Response message input  
- \- “Decline Request” and “Accept Request” buttons

\#\# 10\. Implementation Notes for Code Replication

\#\#\# 10.1 Shadow Specifications  
Common shadow pattern:   
\`\`\`css  
Box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);  
\`\`\`

\#\#\# 10.2 Border Radius Pattern

- Cards/Groups: 5px or 16px  
- \- Buttons: 8px (solid) or 20px (action buttons)

\#\#\# 10.3 Font Stack  
Primary: Lato, DM Sans, Inter  
Fallback: system-ui, sans-serif

\#\#\# 10.4 Spacing Pattern

- Group padding: Defined by container layout  
- \- Element gaps: Using Bubble’s gap spacing  
- \- Margins: Generally 0px with spacing handled by parent containers

\#\# 11\. Data Types Referenced

\#\#\# Bookings \- Leases

- Contains lease information  
- \- Links to Listing data  
- \- Contains Reputation Score (HOST)  
- \- Contains Participants list

\#\#\# Date Change Request

- Date added/removed fields  
- \- Price/Rate information  
- \- Status tracking  
- \- Message fields  
- \- Requested by (User reference)  
- \- Timestamps

\#\#\# Listing

- Property/listing information  
- \- Used for calendar display context

—

This documentation captures the visual design system and conditional logic that controls how the date-change-requests element displays different states based on user interaction and data context.