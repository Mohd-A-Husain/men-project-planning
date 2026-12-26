MEN Project Kickoff: Idea & Data Brainstorming
Introduction
It's almost time to build your own full-stack application!

Before we start coding, let's spend some time thinking about what we want to build, who will use it, and what information our application needs to store.

This is a brainstorming exercise. Your answers do not need to be perfect, and you can change your mind during our project planning session.
Project Requirements
Your application must:
- Use the MEN stack (MongoDB, Express and Node.js) with EJS.
- Start with our men-auth-template.
- Include a total of three schemas, including the existing User schema. One of your additional schemas may be embedded.
- Have a relationship between at least one of your additional schemas and the User schema.
- Include full CRUD functionality for at least one of your additional models.
- Perform at least one meaningful database operation involving your other schema. If it is embedded, you can save or read it through its parent model.
- Use the isSignedIn middleware to protect routes that require authentication.
- Have a styled, consistent visual theme.
You do not need to write any application code for this exercise.
1. Brainstorm Project Ideas
Think about your interests, hobbies, everyday problems, or applications that could be useful to a business or community.

Here are some ideas to get you started, along with examples of information you might store:
- Job Application Tracker: Applications and interviews
- Study Planner: Courses and study sessions
- Restaurant Discovery: Restaurants and reviews
- Community Events Platform: Events and registrations
- Recipe Sharing Platform: Recipes and ingredients
- Book Club Platform: Books and discussions
- Maintenance Request Portal: Maintenance requests and comments
- Travel Planner: Trips and destinations
- Freelance Project Manager: Projects and tasks
- Fitness Tracker: Workouts and exercises
- Small Business Inventory System: Products and stock movements
Remember that every idea will also include the existing User schema.

Come up with three potential project ideas:
- Idea 1 — HireFlow (Job Application Tracker): An app where I can track jobs I applied for and my interviews.
- Idea 2 — AssetFlow (IT Asset Management): An app to keep track of IT equipment and maintenance.
- Idea 3 — SpendWise (Expense Tracker): An app to record daily expenses and organize them by category.
2. Choose a Project
What is your application about?

I want to build an app called HireFlow where users can keep track of the jobs they apply for and their upcoming interviews. I am interested in this idea because I am moving into software development and could use the app myself.

Who would use your application?

Anyone looking for a job, especially fresh graduates and people changing careers.

What problem does your application solve, or what does it help users accomplish?

When applying for jobs on different websites, it can be hard to remember which companies you applied to and whether they responded. I want to keep all of that information in one place.

What are three things users should be able to do in your application?
- Add, view, edit, and delete job applications.
- Update the status of each application.
- Add and manage interview dates.
3. Brainstorm Your Data
Think about what your application needs to remember, even after a user closes their browser or signs out.

For example, a maintenance request application might need to remember:
- The title of the request
- A description of the problem
- The location
- When the request was submitted
- Whether the problem has been resolved
- The user who submitted the request
Eventually, these pieces of information will become fields in our database schemas.
Choosing Data Types
As you brainstorm, consider what type of information each field will store.
- String: Text, such as a title, description, address or image URL.
- Number: A price, quantity, rating or stock count.
- Boolean: Information that has two possible states, such as whether a task is completed (true or false).
- Date: An appointment date, deadline or submission date.
- Array: A list of information, such as tags, ingredients or favorite items.
- ObjectId: An ID that can reference another document, such as the user who created a post.
- Embedded schema: Information stored inside another document, such as comments inside a maintenance request.
What about information with limited choices?
Sometimes we want a field to accept only certain values.

For example, a maintenance request might have a status of:
- Pending
- In Progress
- Resolved
Mongoose allows us to limit the accepted values of a String or Number field using something called enum.

You don't need to know how to write an enum yet. Just consider whether any of your fields should have a limited set of possible values.
Your First Additional Schema
What details do you need to store?

Write each detail alongside its expected data type.

For example:
- title — String
- price — Number
- isAvailable — Boolean
Your fields — Application:
- companyName — String
- jobTitle — String
- location — String
- employmentType — String (Enum: Full-time, Part-time, Contract, Internship, Freelance)
- workplaceType — String (Enum: On-site, Remote, Hybrid)
- salary — Number (optional, monthly BHD)
- jobUrl — String
- applicationDate — Date
- status — String (Enum: Saved, Applied, Screening, Interview, Offer, Accepted, Rejected, Withdrawn)
- notes — String
- owner — ObjectId (references User)
- createdAt — Date
- updatedAt — Date
Your Second Additional Schema
What details do you need to store?

Your fields — Interview:
- application — ObjectId (references Application)
- interviewDate — Date
- interviewType — String (Enum: HR, Technical, Behavioral, Final)
- interviewerName — String
- location — String
- meetingUrl — String
- status — String (Enum: Scheduled, Completed, Cancelled, Rescheduled)
- notes — String
- createdAt — Date
- updatedAt — Date
4. Think About Your User Schema
Our MEN Auth Template already provides a User schema that allows users to create accounts and sign in.

However, you are allowed to add additional fields to this schema to meet the needs of your application!

For example:
- A profile picture
- A display name
- A short biography
- A city
- A favorite category
- A list of saved items
- A company name
Keep the existing username and password fields, but feel free to add more!

What additional information, if any, would you like to store about your users? (Put NONE if you don't want to change the User schema at all)
- fullName — String
- email — String
- careerTitle — String
- profileImage — String (optional image URL)
The existing username and password fields will remain unchanged.
User Roles (Optional)
Not every user necessarily needs to have the same permissions.

For example:
- Customer: Can browse products and submit orders.
- Employee: Can update the status of orders.
- Admin: Can manage products and users.
Other applications might have roles such as:
- Student and instructor
- Organizer and attendee
- Client and freelancer
- Resident and maintenance staff
You are not required to implement multiple roles. Many applications work perfectly well with just one type of user.

Would your application benefit from different user roles?

No. I think one user role is enough for this project.

If yes, what would those roles be, and what could each role do?

N/A. Each user will manage their own applications, interviews, and profile.
5. Think About Relationships
Think back to our Open House application.

Each listing had an owner, and each question had an author.

These relationships allowed us to identify which user a particular piece of data belonged to.

Your application must also have at least one relationship between an additional schema and the User schema.

Which of your schemas will be related to the User schema?

I will connect Application to User using the owner field. Interview will also be connected to Application.

Describe the relationship in a sentence.

For example: Each maintenance request belongs to the user who submitted it.
- Each job application belongs to the user who created it, and a user can have multiple applications.
- Each interview belongs to one job application, and an application can have multiple interviews.
6. Think About Functionality and Permissions
Your application must have full CRUD functionality for at least one of your additional models:
- Create: Add new data.
- Read: View existing data.
- Update: Change existing data.
- Delete: Remove existing data.
Which model will have full CRUD functionality?

I will implement full CRUD for Application. I also want users to be able to add, view, edit, and delete interviews. If an application is deleted, its interviews should be deleted too.

What actions should require a user to be signed in?
- Accessing the personal dashboard.
- Creating, viewing, updating, and deleting job applications.
- Scheduling and managing interviews.
- Updating personal profile information.
I will use isSignedIn on these routes and check ownership on the server so users cannot access or change someone else’s data.
7. Choose a Visual Theme
Your application should have a consistent appearance.

Start thinking about how you would like your application to look and feel.

For example:
- Minimal and modern
- Elegant and sophisticated
- Bright and playful
- Warm and welcoming
- Professional and corporate
- Dark and futuristic
Which style would suit your application?

I want a clean, modern dashboard that is easy to use on both desktop and mobile.

What colors would you like to use?
- Midnight navy for navigation and headings.
- Indigo for buttons and active elements.
- White and light gray for backgrounds and cards.
- Green, amber, and red for application status indicators.
Are there any websites or applications that inspire you?
- Linear
- Notion
- Stripe
- LinkedIn
You do not need to create a wireframe or choose exact colors yet.
8. Explore Stretch Goals
A stretch goal is an optional feature that you can work on after your application's essential features are complete.

One way to add interesting functionality to your application is by using an external API.

An external API allows your application to request information or functionality from another service.

For example, instead of building your own mapping software, your application could use a maps API to display locations.

Some ideas include:
- Maps: Display locations or nearby places.
- Artificial Intelligence: Add an AI assistant or recommendation feature.
- Recipes and Nutrition: Search recipes or retrieve food information.
- Weather: Display weather forecasts.
- Books: Retrieve book information and covers.
- Currency Conversion: Convert prices between currencies.
- Image Upload: Use a file upload or image hosting service to allow users to upload their own images.
You don't need to know how these services work yet. Keep in mind that some public APIs require an account, an API key or payment.

Are there any additional features or APIs you would be interested in exploring?
- Google Calendar API integration for interview scheduling and reminders.
- AI-powered interview preparation using the OpenAI API.
How would these features benefit your application's users?

The calendar feature could help users avoid missing interviews. The AI feature could help them practice interview questions. I would like to try these after the main features are working.
9. Start Thinking About User Stories
A user story describes something a user wants to accomplish.

We normally write user stories using this format:

As a [type of user], I want to [perform an action], so that [reason].

For example:
- As a resident, I want to submit a maintenance request so that I can report a problem in my apartment.
- As a resident, I want to view my previous requests so that I can check their status.
- As a maintenance employee, I want to update the status of a request so that the resident knows when the problem has been resolved.
Write three possible user stories for your application.

If you are considering multiple user roles, remember to think about each type of user.
1. As a job seeker, I want to save and manage my applications so that I can remember which jobs I applied for.
2. As a job seeker, I want to update my application status so that I know where I stand with each company.
3. As a job seeker, I want to keep track of my interview dates so that I can prepare and attend on time.
