DATE CHANGE REQUEST REUSABLE ELEMENT \- DATA SCHEMA ANALYSIS

\==============================================================================

1. REUSABLE ELEMENT OVERVIEW  
2. \==============================================================================

Element Name: date-change-requests  
Element Type: Popup  
Type of Content: Bookings \- Leases

This reusable element is designed to handle date change requests between hosts and guests for lease agreements. It allows users to:

- Add dates to a lease  
- \- Remove dates from a lease    
- \- Swap dates (remove one date and add another)

\==============================================================================  
2\. PRIMARY DATA TYPES USED  
\==============================================================================

1. BOOKINGS \- LEASES (Primary Content Type)  
2. —----------------------------------------  
3. This is the main data type that the reusable element operates on.

Key Fields:

- Agreement Number: text  
- \- Blocked nights: List of Nightses  
- \- Cancellation Policy: ZAT-Features \- Cancellation Policy  
- \- Check-in Code: text  
- \- Contracts: List of texts  
- \- Credit Card Authorization: text  
- \- Current Payment Number: number  
- \- current week number: number  
- \- Date Change Requests: List of Date Change Requests  
- \- Dates for Payment: List of dates  
- \- First Payment Date: date  
- \- Flexible nights: List of Nightses  
- \- Guest: User  
- \- Host: Account \- Host  
- \- Listing: Listing  
- \- Next Payment: number  
- \- Next Payment Due Date: date  
- \- Paid to Date from Guest: number  
- \- Paid to Date to Host: number  
- \- Participants: List of Users  
- \- Payment Records Guest: List of Payment Records  
- \- Payment Records SL-Host: List of Payment Records  
- \- Payments from date changes: List of Payments from Date Changes  
- \- Proposal: Proposal  
- \- Reputation Score (GUEST): number  
- \- Reputation Score (HOST): number  
- \- Reservation Period: date range  
- \- Reservation Period: End: date  
- \- Reservation Period: Start: date  
- \- Throttling \- guest ability: yes/no (default: yes)  
- \- Throttling \- guest NOT show: yes/no (default: no)  
- \- Throttling \- host NOT show: yes/no (default: no)  
- \- Throttling \- host ability: yes/no (default: yes)  
- \- Total Amount of Payments: number  
- \- Total Compensation: number  
- \- Total Rent: number  
- \- total week count: number

B. DATE CHANGE REQUEST (Core Request Data Type)  
—---------------------------------------------  
This data type stores individual date change requests.

Key Fields:

- %compared to regular rate: number  
- \- answer date: date  
- \- Answer to Request: text  
- \- date added: date  
- \- date removed: date  
- \- Decision Outcome Score: number  
- \- expiration date: date  
- \- expiration\_workflowID: text  
- \- lead time of the request: number  
- \- Lease: Bookings \- Leases  
- \- LIST of NEW Dates in the: List of dates  
- \- LIST of OLD Dates in the: List of dates  
- \- Message from Requester: text  
- \- notification\_expiration\_: text  
- \- On Time Score: number  
- \- Price/Rate of the night: number  
- \- Request receiver: User  
- \- request status: date change request status (Option Set)  
- \- Requested by: User  
- \- response time (minutes): number  
- \- Stay Associated 1: Bookings \- Stays  
- \- Stay Associated 2: Bookings \- Stays  
- \- type of request: text (values: “adding”, “removing”, “swapping”)  
- \- visible to the guest?: yes/no (default: yes)  
- \- visible to the host?: yes/no (default: yes)

C. LISTING (Referenced Data Type)  
—------------------------------  
Referenced through: Parent group’s Bookings \- Leases’s Listing  
Used in: G: Calendar config group

4. BOOKINGS \- STAYS (Referenced Data Type)  
5. —---------------------------------------  
6. Key Fields:  
7. \- Dates \- List of dates in time: List of dates  
8. \- Guest: User  
9. \- Host: User  
10. \- Lease: Bookings \- Leases  
11. \- listing: Listing  
12. \- Nights: List of Nightses  
13. \- Stay Status: Stay \- Status (Option Set)

\==============================================================================  
3\. OPTION SETS  
\==============================================================================

1. DATE CHANGE REQUEST STATUS  
2. —--------------------------  
3. Options:  
4. \- Waiting for answer (default)  
5. \- Accepted  
6. \- Rejected  
7. \- Soon to expire  
8. \- Expired  
9. \- Cancelled

B. STAY \- STATUS  
—-------------  
Options:

- Not Started  
- \- Started  
- \- In Progress  
- \- Completed

\==============================================================================  
4\. CUSTOM STATES ON REUSABLE ELEMENT  
\==============================================================================

The date-change-requests reusable element has the following custom states:

1. Calendar start c  
2.    \- Type: date  
3.    \- Is List: Yes

2\. Open requests

- Type: yes/no  
-    \- Is List: Yes

3\. Percentage of n (percentage of new nightly rate)

- Type: number  
-    \- Is List: Yes  
4. Request created  
5.    \- Type: Date Change Request  
6.    \- Is List: Yes

5\. Request created? (boolean flag)

- Type: yes/no  
-    \- Is List: Yes  
-    \- Default: no

6\. Request to manage

- Type: Date Change Request  
-    \- Is List: Yes  
7. Section  
8.    \- Type: text  
9.    \- Is List: Yes

8\. SENDING date

- Type: date  
-    \- Is List: Yes

9\. Step date change

- Type: number  
-    \- Is List: Yes  
-    \- Default: 1

\==============================================================================  
5\. KEY ELEMENT GROUPS AND DATA SOURCES  
\==============================================================================

1. G: Calendar config  
2. —------------------  
3. \- Type of content: Listing  
4. \- Data source: Parent group’s Bookings \- Leases’s Listing  
5. \- Conditionals:  
6.   \* When date-change-requests’s request created? Is yes → visible  
7.   \* When date-change-requests’s request to manage is not empty → visible  
8.   \* When date-change-requests’s section is “reputation” → visible

B. G: manage request accept decline  
—--------------------------------  
Used for accepting/declining incoming requests

C. G: message of success request  
—-----------------------------  
Shows success messages after request creation

D. G: ability to disallow requests  
—-------------------------------  
Handles throttling warnings when too many requests are made

E. G: overall score  
—----------------  
Displays reputation score information

\==============================================================================  
6\. CONDITIONALS AND DATA BEHAVIOR  
\==============================================================================

1. REQUEST THROTTLING LOGIC  
2. —------------------------  
3. The system implements throttling to prevent abuse:  
4. \- If Date Change Requests count \>= 10: Show warning 2, terminate workflow  
5. \- If Date Change Requests count \>= 5: Show warning 1 (if NOT show warning is no)  
6. \- Throttling fields on Bookings-Leases control this behavior

B. REQUEST STATUS FLOW  
—-------------------

1. User creates request → status \= “Waiting for answer”  
2. 2\. Request expires → status \= “Expired” (via scheduled backend workflow)  
3. 3\. Request accepted → status \= “Accepted”  
4. 4\. Request rejected → status \= “Rejected”  
5. 5\. User cancels → status \= “Cancelled”

C. VISIBILITY CONDITIONALS  
—-----------------------

- Requests visible to guest: visible to the guest? Field  
- \- Requests visible to host: visible to the host? Field

\==============================================================================  
7\. SEARCHES AND DATA QUERIES  
\==============================================================================

Key searches used in the element:

1. List of Booked Dates after Requests  
2.    \- Displays: “date-change-requests’s Bookings \- Leases’s List of Booked Dates after Requests:filtered:count”  
3.    \- Shows remaining nights after pending requests

2\. Date Change Requests filtered

- “Parent group’s Bookings \- Leases’s Date Change Requests:filtered”  
-    \- Used to check request counts for throttling

3\. Participants filtered

- “Parent group’s Date Change Request’s Lease’s Participants:filtered:first item”  
-    \- Gets the other party in the lease

\==============================================================================  
8\. WORKFLOWS OVERVIEW  
\==============================================================================

1. FRONTEND WORKFLOWS (46 total)  
2. —-----------------------------

Request Actions (6):

- B: Request adding is clicked GUEST  
- \- B: Request adding is clicked HOST  
- \- B: Request removing is clicked GUEST  
- \- B: Request removing is clicked HOST  
- \- B: request swapping is clicked GUEST  
- \- B: request swapping is clicked HOST

Request Response (3):

- B: Accept the request is clicked  
- \- B: Cancel request is clicked  
- \- B: Decline the request is clicked

Custom Events (10):

- Alerts general  
- \- close and reset  
- \- create payments from date change  
- \- date-change-request-adding  
- \- date-change-request-removing  
- \- date-change-request-swapping  
- \- reactivate ability to create requests  
- \- update reputation score  
- \- warning 1  
- \- warning 2

B. BACKEND WORKFLOWS (9)  
—---------------------

1. Core-accept-date-change-request  
2.    \- Parameters: date change req (Date Change Request)  
3.    \- Steps: Updates Bookings-Leases dates based on request type

2\. Core-create-expiration-of-date-request

- Schedules expiration workflow

3\. Core-decline-date-change-request

- Handles rejection logic  
4. CORE-expiration-date-request  
5.    \- Expires requests after timeout

5\. CORE-expiration-reminder

- Sends reminder before expiration  
6. Core-restore-ability-to-create-requests  
7.    \- Re-enables request creation after throttling

7\. Date-change-request-adding

- Creates new Date Change Request for adding dates  
8. Date-change-request-removing  
9.    \- Creates new Date Change Request for removing dates

9\. Date-change-request-swapping

- Creates new Date Change Request for swapping dates

\==============================================================================  
9\. PLUGIN DEPENDENCIES  
\==============================================================================

1T \- List of Dates Plugin

- Creates a list of dates with custom intervals  
- \- Exposes state: List of Dates  
- \- Version: 1.3.1

\==============================================================================

10. DATA FLOW SUMMARY  
11. \==============================================================================  
12. CREATING A REQUEST:  
13.    User clicks Add/Remove/Swap →   
14.    Check throttling →   
15.    If allowed, trigger custom event →   
16.    Schedule backend workflow to create Date Change Request →   
17.    Update custom states →   
18.    Show success message

2\. ACCEPTING A REQUEST:  
   User clicks Accept →   
   Show confetti animation →   
   Schedule core-accept-date-change-request →   
   Backend updates Bookings-Leases dates →   
   Cancel expiration workflows →   
   Update reputation score →   
   Create payments if needed →   
   Hide popup

3\. DECLINING A REQUEST:  
   User clicks Decline →   
   Schedule core-decline-date-change-request →   
   Update request status to Rejected →   
   Update reputation score →   
   Send notification to requester

4\. REQUEST EXPIRATION:  
   Scheduled workflow triggers →   
   Update status to Expired →   
   Send notification

\==============================================================================  
11\. KEY DATA RELATIONSHIPS  
\==============================================================================

Bookings \- Leases  
    ├── Date Change Requests (List)  
    │   ├── date added  
    │   ├── date removed  
    │   ├── request status (Option Set)  
    │   ├── Requested by (User)  
    │   └── Request receiver (User)  
    │  
    ├── Guest (User)  
    ├── Host (Account \- Host)  
    ├── Listing  
    ├── Participants (List of Users)  
    └── Proposal  
         └── hc nightly price (used for pricing)