DATE CHANGE REQUEST REUSABLE ELEMENT \- WORKFLOW ANALYSIS

\============================================================  
OVERVIEW  
\============================================================

This document provides a comprehensive analysis of the “date-change-requests” reusable element in Bubble. This element manages date change requests between hosts and guests for leases, supporting three operations:

1. Adding a new date to a lease  
2. 2\. Removing a date from a lease    
3. 3\. Swapping dates (remove one, add another)

TOTAL WORKFLOWS: 46

WORKFLOW CATEGORIES:

- Uncategorized: 5 workflows  
- \- Close Actions: 9 workflows    
- \- Custom Events: 10 workflows  
- \- Date & Booking Changes: 6 workflows  
- \- Do When Condition: 6 workflows  
- \- Navigation: 1 workflow  
- \- Request Actions: 6 workflows  
- \- Request Response: 3 workflows

\============================================================  
KEY DATA TYPES & REFERENCES  
\============================================================

MAIN DATA TYPES:

- Bookings \- Leases: The lease record being modified  
- \- Date Change Requests: Records tracking all date change requests  
- \- User: The current user making the request

KEY ELEMENTS REFERENCED:

- Date-change-requests: The main reusable element container  
- \- leases-date-request-calendar-NEW: Calendar component for date selection  
- \- G: slider html to select: Price slider component  
- \- MI: Message when requesting: Message input component  
- \- E: Date Change percent change: Percent change calculator  
- \- JavascripttoBubble A: JavaScript bridge for price values

KEY CUSTOM STATES ON date-change-requests:

- Calendar start date (date): Current calendar view start date  
- \- request created? (text): “yes” when request submitted successfully  
- \- Step date change request creation (number): Current step in the creation wizard  
- \- price of request (number): Calculated price for the request  
- \- predetermined message (text): Pre-filled message content

\============================================================  
CUSTOM EVENTS (10)  
\============================================================

These are the core reusable workflows that handle the main logic.

—--------------------------------------------------------

1. Date-change-request-adding (copy)  
2. —--------------------------------------------------------  
3. PURPOSE: Creates a new date addition request

PARAMETERS:

- Lease (Bookings \- Leases, required): The lease to add the date to  
- \- date to add (date, required): The date being requested to add

WORKFLOW STEPS:  
Step 1: Schedule API Workflow “date-change-request-adding”

- API Workflow: date-change-request-adding  
-   \- lease: lease (parameter)  
-   \- date to add: date to add (parameter)  
-   \- user requesting: Current User  
-   \- message of request: MI: Message when requesting’s value  
-   \- price: JavascripttoBubble A’s value  
-   \- percent price change: E: Date Change percent change’s value  
-   \- Scheduled date: Current date/time  
-   \- Ignore privacy rules: YES

Step 2: Reset relevant inputs

- Clears all form inputs after submission

Step 3: Set states request created? Of date-change-requests

- Element: date-change-requests  
-   \- Custom state: request created?  
-   \- Value: “yes”

Step 4: Set states predetermined message of MI: Message when requesting

- Clears the message field

Step 5: Trigger Alerts general \- SUCCESS

- Custom event: Alerts general  
-   \- alert type: success notification

Step 6: Add a pause before next action

- Adds delay for UX purposes

Step 7: Scroll to B: Manage your Date Cha

- Scrolls to the management section

DATA IMPACT: Creates new Date Change Request record via API workflow

—--------------------------------------------------------  
2\. Date-change-request-removing  
—--------------------------------------------------------  
PURPOSE: Creates a date removal request

PARAMETERS:

- Lease (Bookings \- Leases, required): The lease to remove the date from  
- \- date to remove (date, required): The date being requested for removal

WORKFLOW STEPS:  
Step 1: Schedule API Workflow “date-change-request-removing”

- Similar parameters as adding workflow  
-     
- Step 2: Reset relevant inputs

Step 3: Set states predetermined message of MI: Message when requesting

Step 4: Set states request created? Of date-change-requests

- Value: “yes”

Step 5: Trigger Alerts general \- SUCCESS

Step 6: Add a pause before next action

Step 7: Scroll to B: Manage your Date Cha

DATA IMPACT: Creates new Date Change Request record for removal

—--------------------------------------------------------  
3\. Date-change-request-swapping (copy)  
—--------------------------------------------------------  
PURPOSE: Creates a date swap request (remove one date, add another)

PARAMETERS:

- Date to add (date, required): The new date to add  
- \- date to remove (date, required): The date to remove  
- \- lease (Bookings \- Leases, required): The target lease

WORKFLOW STEPS:  
Step 1: Schedule API Workflow “date-change-request-swapping”

- Sends both dates to backend for atomic swap

Step 2: Reset relevant inputs

Step 3: Set states request created? Of date-change-requests

- Value: “yes”

Step 4: Set states predetermined message of MI: Message when requesting

Step 5: Trigger Alerts general \- SUCCESS

Step 6: Add a pause before next action

Step 7: Scroll to B: Manage your Date Cha

DATA IMPACT: Creates new Date Change Request record for swap operation

—--------------------------------------------------------

4. Alerts general  
5. —--------------------------------------------------------  
6. PURPOSE: Displays notifications/alerts to users

PARAMETERS:

- Title (text): Alert title  
- \- content (text): Alert message  
- \- time (ms) (number): Display duration  
- \- alert type (text): Type of alert (success, error, information, warning)  
- \- Show on Live? (text): Whether to show in production

—--------------------------------------------------------  
5\. Close and reset  
—--------------------------------------------------------  
PURPOSE: Closes the date change request interface and resets state

—--------------------------------------------------------  
6\. Create payments from date cha…  
—--------------------------------------------------------  
PURPOSE: Handles payment creation for approved date changes

—--------------------------------------------------------

7. Reactivate ability to create requ…  
8. —--------------------------------------------------------  
9. PURPOSE: Re-enables the ability to create requests after cooldown or limit

—--------------------------------------------------------  
8\. Update reputation score  
—--------------------------------------------------------  
PURPOSE: Updates user reputation scores based on request activity

—--------------------------------------------------------  
9\. Warning 1  
—--------------------------------------------------------  
PURPOSE: Displays warning when user has 5-9 pending requests  
THROTTLING: Shows popup warning at 5+ requests

—--------------------------------------------------------

10. Warning 2  
11. —--------------------------------------------------------  
12. PURPOSE: Displays warning and blocks when user has 10+ pending requests  
13. THROTTLING: Hard limit at 10 requests

\============================================================  
REQUEST ACTIONS (6)  
\============================================================

These workflows are triggered by user button clicks.

—--------------------------------------------------------

1. B: Request adding is clicked GUEST (copy)  
2. —--------------------------------------------------------  
3. TRIGGER: When Element “B: Request adding” is clicked  
4. CONDITION: Current User is Parent group’s Bookings \- Leases’s Guest

WORKFLOW STEPS (with throttling logic):

Step 1: Trigger warning 2

- ONLY WHEN: Parent group’s Bookings \- Leases’s Date Change Requests:filtered:count \>= 10  
-   \- Shows hard limit warning

Step 2: Terminate this workflow

- ONLY WHEN: Parent group’s Bookings \- Leases’s Date Change Requests:filtered:count \>= 10  
-   \- Prevents submission when at hard limit

Step 3: Trigger warning 1

- ONLY WHEN: Parent group’s Bookings \- Leases’s Date Change Requests:filtered:count \>= 5   
-     AND Parent group’s Bookings \- Leases’s Throttling \- guest NOT show warning popup is “no”  
-   \- Shows soft warning at 5+ requests

Step 4: Terminate this workflow

- ONLY WHEN: Same condition as Step 3  
-   \- Pauses to let user acknowledge warning

Step 5: Trigger date-change-request-adding (copy)

- Custom event: date-change-request-adding (copy)  
-   \- lease: Parent group’s Bookings \- Leases  
-   \- date to add: leases-date-request-calendar-NEW’s date to add

THROTTLING LOGIC:

- 0-4 requests: Normal operation  
- \- 5-9 requests: Warning popup shown, can continue after acknowledging  
- \- 10+ requests: Blocked completely

—--------------------------------------------------------  
2\. B: Request adding is clicked HOST  
—--------------------------------------------------------  
TRIGGER: When Element “B: Request adding” is clicked  
CONDITION: Current User is Parent group’s Bookings \- Leases’s Host

Same throttling logic but checks Host-specific throttling fields

—--------------------------------------------------------  
3\. B: Request removing is clicked GUEST  
—--------------------------------------------------------  
TRIGGER: When Element “B: Request removing” is clicked    
CONDITION: Current User is Parent group’s Bookings \- Leases’s Guest

Triggers: date-change-request-removing  
Parameters:

- Lease: Parent group’s Bookings \- Leases  
- \- date to remove: leases-date-request-calendar-NEW’s date to remove

—--------------------------------------------------------  
4\. B: Request removing is clicked HOST  
—--------------------------------------------------------  
Same as above but for Host users

—--------------------------------------------------------

5. B: request swapping is clicked GUEST  
6. —--------------------------------------------------------  
7. TRIGGER: When Element “B: request swapping” is clicked  
8. CONDITION: Current User is Parent group’s Bookings \- Leases’s Guest

Triggers: date-change-request-swapping (copy)  
Parameters:

- Lease: Parent group’s Bookings \- Leases  
- \- date to add: leases-date-request-calendar-NEW’s date to add  
- \- date to remove: leases-date-request-calendar-NEW’s date to remove

—--------------------------------------------------------  
6\. B: request swapping is clicked HOST  
—--------------------------------------------------------  
Same as above but for Host users

\============================================================  
DO WHEN CONDITIONS (6)  
\============================================================

These are reactive workflows that run when certain conditions become true.

—--------------------------------------------------------

1. Every time condition \- Booking Lease Change  
2. —--------------------------------------------------------  
3. RUN THIS: Every time  
4. CONDITION: date-change-requests’s Bookings \- Leases is not leases-date-request-calendar-NEW’s lease

ACTION:  
Step 1: Set state lease of leases-date-request-calendar-NEW

- Synchronizes the calendar’s lease reference when parent changes

PURPOSE: Keeps calendar component in sync with the selected lease

—--------------------------------------------------------  
2\. Every time condition \- Calendar Start Date  
—--------------------------------------------------------  
RUN THIS: Every time  
CONDITION: date-change-requests’s calendar start date changes

ACTION: Updates calendar display based on new start date

—--------------------------------------------------------  
3-5. Every time condition \- Calendar State Changes  
—--------------------------------------------------------  
These monitor the leases-date-request-calendar-NEW component for:

- Date to add changes  
- \- date to remove changes  
- \- lease selection changes

PURPOSE: Reactive state management to keep UI synchronized

—--------------------------------------------------------  
6\. Every time condition \- Step Change  
—--------------------------------------------------------  
RUN THIS: Every time  
CONDITION: date-change-requests’s Step date change request creation changes

ACTION: Updates UI to show appropriate wizard step

\============================================================  
NAVIGATION WORKFLOWS  
\============================================================

—--------------------------------------------------------  
T: Back is clicked  
—--------------------------------------------------------  
TRIGGER: When Element “T: Back” is clicked

WORKFLOW STEPS:  
Step 1: Set states calendar start date of date-change-requests

- ONLY WHEN: leases-date-request-calendar-NEW’s date to add is not empty  
-   \- Value: leases-date-request-calendar-NEW’s date to add  
-   \- PURPOSE: Sets calendar to show date being added

Step 2: Set states calendar start date of date-change-requests  

- ONLY WHEN: leases-date-request-calendar-NEW’s date to remove is not empty  
-   \- Value: leases-date-request-calendar-NEW’s date to remove  
-   \- PURPOSE: Sets calendar to show date being removed

Step 3: Set states Step date change request creation of date-change-requests

- Value: 1  
-   \- PURPOSE: Goes back to step 1

—--------------------------------------------------------  
T: Back to Calendar is clicked  
—--------------------------------------------------------  
TRIGGER: When Element “T: Back to Calendar” is clicked

WORKFLOW STEPS:  
Step 1: Set states calendar start date \- DATE TO ADD not empty

- Conditional: date to add not empty

Step 2: Set states calendar start date \- DATE TO REMOVE not empty

- Conditional: date to remove not empty

Step 3: Set states request created? Of date-change-requests

- Resets the created flag

Step 4: Set states Step date change request creation of date-change-requests

- ONLY WHEN: Current page width \< 900 (mobile)  
-   \- Sets step for mobile navigation

Step 5: Set state date to add of leases-date-request-calendar-NEW

- Clears the selected date

—--------------------------------------------------------  
T: Next is clicked  
—--------------------------------------------------------  
Advances to next step in the wizard

—--------------------------------------------------------  
T: Go to leases page is clicked  
—--------------------------------------------------------  
Navigates to the main leases page

\============================================================  
CLOSE ACTIONS (9)  
\============================================================

These handle closing various sections/popups.

—--------------------------------------------------------  
I: Close reputation section is clicked  
—--------------------------------------------------------  
Closes the reputation display section

—--------------------------------------------------------  
I: Close request created section  
—--------------------------------------------------------  
Closes the success confirmation after request creation

—--------------------------------------------------------  
I: Close request section is clicked (multiple)  
—--------------------------------------------------------  
Multiple versions for different contexts:

- Desktop view  
- \- Mobile view  
- \- Different states

—--------------------------------------------------------  
I: close warning popup is clicked (x2)  
—--------------------------------------------------------  
Closes throttling warning popups  
Also sets “Throttling \- guest/host show warning popup” to “yes” to prevent re-showing

—--------------------------------------------------------  
T: close bottom is clicked  
—--------------------------------------------------------  
Closes bottom navigation/panel

\============================================================  
STATE MANAGEMENT SUMMARY  
\============================================================

CUSTOM STATES ON date-change-requests:

1. Calendar start date (date)  
2.    \- Controls which month/date the calendar displays  
3.    \- Set when navigating back or selecting dates

2\. Request created? (text)

- Values: empty, “yes”  
-    \- Set to “yes” after successful API workflow scheduling  
-    \- Used to show success confirmation

3\. Step date change request creation (number)

- Values: 1, 2, 3 (wizard steps)  
-    \- 1 \= Calendar/date selection  
-    \- 2 \= Price/message configuration  
-    \- 3 \= Confirmation/review  
4. Price of request (number)  
5.    \- Calculated price from JavaScript slider  
6.    \- Set via JavascripttoBubble bridge

5\. Predetermined message (text)

- Pre-filled message content  
-    \- Cleared after submission

CUSTOM STATES ON leases-date-request-calendar-NEW:

1. Date to add (date)  
2.    \- The date user wants to add to lease  
3.    \- Set when user selects date for addition

2\. Date to remove (date)

- The date user wants to remove from lease  
-    \- Set when user selects date for removal

3\. Lease (Bookings \- Leases)

- Reference to the current lease being modified  
-    \- Synchronized via Do When Condition

\============================================================  
API WORKFLOWS CALLED  
\============================================================

The frontend triggers these backend API workflows:

1. Date-change-request-adding  
2.    \- Creates a Date Change Request record  
3.    \- Type: “adding”  
4.    \- Links to lease, user, dates, price, message

2\. Date-change-request-removing

- Creates a Date Change Request record  
-    \- Type: “removing”  
-    \- Links to lease, user, dates, price, message

3\. Date-change-request-swapping

- Creates a Date Change Request record  
-    \- Type: “swapping”  
-    \- Includes both date\_to\_add and date\_to\_remove  
-    \- Links to lease, user, dates, price, message

\============================================================  
THROTTLING SYSTEM  
\============================================================

The element implements a throttling system to prevent spam:

GUEST THROTTLING:

- Checks: Parent group’s Bookings \- Leases’s Date Change Requests:filtered:count  
- \- Soft limit: 5 requests (warning shown)  
- \- Hard limit: 10 requests (blocked)  
- \- Uses: Throttling \- guest NOT show warning popup field

HOST THROTTLING:

- Same structure but uses Host-specific fields  
- \- Soft limit: 5 requests  
- \- Hard limit: 10 requests  
- \- Uses: Throttling \- host NOT show warning popup field

FILTER LOGIC:  
The :filtered modifier likely filters for pending/active requests only (not completed/rejected)

\============================================================  
CONDITIONAL EXPRESSIONS SUMMARY  
\============================================================

KEY CONDITIONALS:

1. User Role Check:  
2.    Current User is Parent group’s Bookings \- Leases’s Guest  
3.    Current User is Parent group’s Bookings \- Leases’s Host

2\. Throttling Check:  
   Parent group’s Bookings \- Leases’s Date Change Requests:filtered:count \>= 5  
   Parent group’s Bookings \- Leases’s Date Change Requests:filtered:count \>= 10

3\. Date Selection Check:  
   leases-date-request-calendar-NEW’s date to add is not empty  
   leases-date-request-calendar-NEW’s date to remove is not empty

4. Mobile/Desktop Check:  
5.    Current page width \< 900

5\. Lease Sync Check:  
   Date-change-requests’s Bookings \- Leases is not leases-date-request-calendar-NEW’s lease

\============================================================  
DATA FLOW FOR CODE RECREATION  
\============================================================

TO RECREATE THIS IN CODE:

1. STATE MANAGEMENT:  
2.    \- Use React useState or similar for:  
3.      \* currentStep (number)  
4.      \* calendarStartDate (Date)  
5.      \* dateToAdd (Date | null)  
6.      \* dateToRemove (Date | null)  
7.      \* requestCreated (boolean)  
8.      \* selectedLease (Lease)  
9.      \* requestPrice (number)  
10.      \* requestMessage (string)

2\. API CALLS:

- POST /api/date-change-requests/add  
-    \- POST /api/date-change-requests/remove  
-    \- POST /api/date-change-requests/swap

3\. THROTTLING:

- GET /api/leases/:id/date-change-requests/count  
-    \- Implement client-side checks before submission  
-    \- Show warnings at 5+ requests  
-    \- Block at 10+ requests

4\. WEBSOCKET/REAL-TIME:

- Lease synchronization when parent changes  
-    \- Request count updates

5\. UI COMPONENTS:

- Calendar picker  
-    \- Price slider (with JS bridge)  
-    \- Message input  
-    \- Multi-step wizard  
-    \- Warning modals  
-    \- Success confirmation

\============================================================  
END OF DOCUMENT  
\============================================================