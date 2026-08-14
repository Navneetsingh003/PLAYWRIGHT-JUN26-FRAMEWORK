# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\user-registration-test.spec.js >> User Registration Scenarios >> User Registration Test 101
- Location: tests\smoke\user-registration-test.spec.js:8:13

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Signup successfully, Please login!')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Signup successfully, Please login!')
  - Test ended.

```

```yaml
- navigation:
  - img "logo"
  - heading "Learn Automation Courses" [level=1]
  - img "menu"
  - text: Learn Automation Courses
  - img "delete"
  - link "Home":
    - /url: /
  - link "Practise":
    - /url: /practise
  - button "Log in"
- heading "Sign Up" [level=2]
- textbox "Name": Madhavi
- textbox "Email": Madhaviemail
- textbox "Password must be atleast 6 characters":
  - /placeholder: Password
  - text: chawla
- heading "Interests" [level=4]
- checkbox "JMeter" [checked]
- text: JMeter
- checkbox "JavaScript"
- text: JavaScript
- checkbox "Java"
- text: Java
- checkbox "TestNG"
- text: TestNG
- checkbox "Devops"
- text: Devops
- checkbox "AI"
- text: AI
- checkbox "MySQL"
- text: MySQL
- checkbox "Playwright_1786426463636"
- text: Playwright_1786426463636
- heading "Gender" [level=4]
- radio [checked]
- text: Male
- radio
- text: Female
- heading "State:" [level=4]
- combobox:
  - option "Andhra Pradesh"
  - option "Arunachal Pradesh"
  - option "Assam"
  - option "Bihar"
  - option "Chhattisgarh"
  - option "Goa"
  - option "Gujarat"
  - option "Haryana"
  - option "Himachal Pradesh"
  - option "Jammu and Kashmir"
  - option "Jharkhand"
  - option "Karnataka" [selected]
  - option "Kerala"
  - option "Madhya Pradesh"
  - option "Maharashtra"
  - option "Manipur"
  - option "Meghalaya"
  - option "Mizoram"
  - option "Nagaland"
  - option "Odisha"
  - option "Punjab"
  - option "Rajasthan"
  - option "Sikkim"
  - option "Tamil Nadu"
  - option "Telangana"
  - option "Tripura"
  - option "Uttarakhand"
  - option "Uttar Pradesh"
  - option "West Bengal"
  - option "Andaman and Nicobar Islands"
  - option "Chandigarh"
  - option "Dadra and Nagar Haveli"
  - option "Daman and Diu"
  - option "Delhi"
  - option "Lakshadweep"
  - option "Puducherry"
- heading "Hobbies:" [level=4]
- listbox:
  - option "Playing" [selected]
  - option "Reading" [selected]
  - option "Swimming" [selected]
  - option "Singing"
  - option "Dancing"
- button "Sign up"
- link "Already a user? Login":
  - /url: /login
- img "Login"
- heading "Learn Automation By Mukesh Otwani" [level=3]
- heading "©2023 All rights reserved" [level=2]
- link:
  - /url: https://youtube.com/MukeshOtwani
  - img
- link:
  - /url: https://twitter.com/MukeshOtwani
  - img
- link:
  - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
  - img
- link:
  - /url: https://www.facebook.com/groups/256655817858291
  - img
```

# Test source

```ts
  1  | import {test, expect} from "../../fixture/fixture.js"
  2  | import users from "../../testdata/json/users-registration.json"
  3  | 
  4  | test.describe("User Registration Scenarios", () => {
  5  | 
  6  |     for(let i=0; i<users.length; i++){
  7  | 
  8  |         test(`User Registration Test ${users[i].testid}`, async ({page, loginPage, registrationPage}) => {
  9  | 
  10 |             await page.goto("/login");
  11 | 
  12 |             await loginPage.clickSignUpLink();
  13 | 
  14 |             await registrationPage.enterName(users[i].name);
  15 |             await registrationPage.enterEmail(users[i].email);
  16 |             await registrationPage.enterPassword(users[i].password);
  17 |             await registrationPage.selectInterest();
  18 |             await registrationPage.selectGender();
  19 |             await registrationPage.selectState(users[i].state);
  20 |             await registrationPage.selectHobbies(users[i].hobbies);
  21 |             await registrationPage.clickSignUpButton();
  22 | 
> 23 |             await expect(page.getByText("Signup successfully, Please login!")).toBeVisible();
     |                                                                                ^ Error: expect(locator).toBeVisible() failed
  24 | 
  25 |         })
  26 |     }
  27 | })
```