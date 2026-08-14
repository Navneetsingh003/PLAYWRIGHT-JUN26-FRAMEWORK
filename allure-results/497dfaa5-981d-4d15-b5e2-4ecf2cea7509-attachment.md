# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\manage-category-test.spec.js >> Manage Category - Create, Edit and Delete Category >> Category All actions Test
- Location: tests\e2e\manage-category-test.spec.js:6:9

# Error details

```
ReferenceError: CategoryPage is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6] [cursor=pointer]:
        - img "logo" [ref=e7]
        - heading "Learn Automation Courses" [level=1] [ref=e8]
      - generic [ref=e9]:
        - button "Cart" [ref=e10] [cursor=pointer]
        - generic [ref=e11]: Manage
        - img "menu" [ref=e12] [cursor=pointer]
        - generic [ref=e13]:
          - generic [ref=e14]:
            - text: Learn Automation Courses
            - img "delete" [ref=e15] [cursor=pointer]
          - generic [ref=e16]:
            - link "Home" [ref=e17] [cursor=pointer]:
              - /url: /
            - link "Practise" [ref=e19] [cursor=pointer]:
              - /url: /practise
            - button "Sign out" [active] [ref=e21] [cursor=pointer]
  - generic [ref=e24]:
    - generic [ref=e28]:
      - generic [ref=e29]:
        - heading "Selenium For Web Automation" [level=2] [ref=e30]
        - paragraph [ref=e31]: Selenium For Web Automation...
      - generic [ref=e32]:
        - img "instructor" [ref=e33]
        - text: Mukesh Otwani
      - generic [ref=e34]:
        - img "clock" [ref=e35]
        - generic [ref=e36]: "Start:"
        - text: Mon Feb 17 2025
      - generic [ref=e37]:
        - img "clock" [ref=e38]
        - generic [ref=e39]: "Finish:"
        - text: Mon Mar 17 2025
      - generic [ref=e40]:
        - text: "Price:"
        - generic [ref=e41]: ₹1500
      - button [ref=e42] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e43]
    - generic [ref=e47]:
      - generic [ref=e48]:
        - heading "Playwright with Java" [level=2] [ref=e49]
        - paragraph [ref=e50]: This course is a complete guide to create a framework project- Beginner Level...
      - generic [ref=e51]:
        - img "instructor" [ref=e52]
        - text: Shaik Jr
      - generic [ref=e53]:
        - img "clock" [ref=e54]
        - generic [ref=e55]: "Start:"
        - text: Wed Jun 03 2026
      - generic [ref=e56]:
        - img "clock" [ref=e57]
        - generic [ref=e58]: "Finish:"
        - text: Mon Aug 03 2026
      - generic [ref=e59]:
        - text: "Price:"
        - generic [ref=e60]: ₹15000
      - button [ref=e61] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e62]
    - generic [ref=e66]:
      - generic [ref=e67]:
        - heading "Playwright with Java practice" [level=2] [ref=e68]
        - paragraph [ref=e69]: Learning and Practice...
      - generic [ref=e70]:
        - img "instructor" [ref=e71]
        - text: SelfLearning
      - generic [ref=e72]:
        - img "clock" [ref=e73]
        - generic [ref=e74]: "Start:"
        - text: Mon Jul 13 2026
      - generic [ref=e75]:
        - img "clock" [ref=e76]
        - generic [ref=e77]: "Finish:"
        - text: Sat Sep 12 2026
      - generic [ref=e78]:
        - text: "Price:"
        - generic [ref=e79]: ₹1000
      - button [ref=e80] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e81]
    - generic [ref=e85]:
      - generic [ref=e86]:
        - heading "PW-TS" [level=2] [ref=e87]
        - paragraph [ref=e88]: Playwright Typescript Course...
      - generic [ref=e89]:
        - img "instructor" [ref=e90]
        - text: Deepak
      - generic [ref=e91]:
        - img "clock" [ref=e92]
        - generic [ref=e93]: "Start:"
        - text: Mon Aug 10 2026
      - generic [ref=e94]:
        - img "clock" [ref=e95]
        - generic [ref=e96]: "Finish:"
        - text: Mon Sep 28 2026
      - generic [ref=e97]:
        - text: "Price:"
        - generic [ref=e98]: ₹9999
      - button [ref=e99] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e100]
    - generic [ref=e104]:
      - generic [ref=e105]:
        - heading "playwright" [level=2] [ref=e106]
        - paragraph [ref=e107]: tesyt...
      - generic [ref=e108]:
        - img "instructor" [ref=e109]
        - text: Mukesh Otwani
      - generic [ref=e110]:
        - img "clock" [ref=e111]
        - generic [ref=e112]: "Start:"
        - text: Mon Aug 10 2026
      - generic [ref=e113]:
        - img "clock" [ref=e114]
        - generic [ref=e115]: "Finish:"
        - text: Thu Sep 10 2026
      - generic [ref=e116]:
        - text: "Price:"
        - generic [ref=e117]: ₹500
      - button [ref=e118] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e119]
    - generic [ref=e123]:
      - generic [ref=e124]:
        - heading "playwright with js 1786375156665" [level=2] [ref=e125]
        - paragraph [ref=e126]: test...
      - generic [ref=e127]:
        - img "instructor" [ref=e128]
        - text: Mukesh Otwani
      - generic [ref=e129]:
        - img "clock" [ref=e130]
        - generic [ref=e131]: "Start:"
        - text: Mon Sep 28 2026
      - generic [ref=e132]:
        - img "clock" [ref=e133]
        - generic [ref=e134]: "Finish:"
        - text: Thu Sep 10 2026
      - generic [ref=e135]:
        - text: "Price:"
        - generic [ref=e136]: ₹600
      - button [ref=e137] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e138]
    - generic [ref=e142]:
      - generic [ref=e143]:
        - heading "playwright with js 1786375667501" [level=2] [ref=e144]
        - paragraph [ref=e145]: test...
      - generic [ref=e146]:
        - img "instructor" [ref=e147]
        - text: Mukesh Otwani
      - generic [ref=e148]:
        - img "clock" [ref=e149]
        - generic [ref=e150]: "Start:"
        - text: Mon Sep 28 2026
      - generic [ref=e151]:
        - img "clock" [ref=e152]
        - generic [ref=e153]: "Finish:"
        - text: Thu Sep 10 2026
      - generic [ref=e154]:
        - text: "Price:"
        - generic [ref=e155]: ₹600
      - button [ref=e156] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e157]
    - generic [ref=e161]:
      - generic [ref=e162]:
        - heading "playwright with js 1786375717856" [level=2] [ref=e163]
        - paragraph [ref=e164]: test...
      - generic [ref=e165]:
        - img "instructor" [ref=e166]
        - text: Mukesh Otwani
      - generic [ref=e167]:
        - img "clock" [ref=e168]
        - generic [ref=e169]: "Start:"
        - text: Mon Sep 28 2026
      - generic [ref=e170]:
        - img "clock" [ref=e171]
        - generic [ref=e172]: "Finish:"
        - text: Thu Sep 10 2026
      - generic [ref=e173]:
        - text: "Price:"
        - generic [ref=e174]: ₹600
      - button [ref=e175] [cursor=pointer]:
        - text: Add to Cart
        - img "right arrow" [ref=e176]
  - generic [ref=e178]:
    - generic [ref=e179]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e180]
      - heading "©2023 All rights reserved" [level=2] [ref=e181]
    - generic [ref=e182] [cursor=pointer]:
      - link [ref=e183]:
        - /url: https://youtube.com/MukeshOtwani
      - link [ref=e187]:
        - /url: https://twitter.com/MukeshOtwani
      - link [ref=e190]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
      - link [ref=e193]:
        - /url: https://www.facebook.com/groups/256655817858291
```

# Test source

```ts
  1  | import {test as base, expect} from "@playwright/test"
  2  | import data from "../testdata/json/valid-cred.json"
  3  | import {LoginPage} from "../pages/login.page"
  4  | import { DashboardPage } from "../pages/dashboard.page"
  5  | import { RegistrationPage } from "../pages/registration.page"
  6  | 
  7  | 
  8  | 
  9  | const test = base.extend({
  10 | 
  11 |     loginPage: async ({page}, use) => {
  12 | 
  13 |         const loginPage = new LoginPage(page);
  14 |         await use(loginPage);
  15 | 
  16 |     },
  17 | 
  18 |     loggedInUserAndLogout: async({page}, use) => {
  19 | 
  20 |         const loginPage = new LoginPage(page);
  21 |         page.goto("/login"); // or loginPage.goto("/login") -- as class LoginPage extends BasePage which has goto()
  22 |         
  23 |         await loginPage.loginToApplication(data.username, data.password);
  24 | 
  25 |         await use(loginPage);
  26 | 
  27 |         const dashboardPage = new DashboardPage(page);
  28 |         await dashboardPage.logoutFromApplication();
  29 |     },
  30 |     
  31 |     dashboardPage: async ({page}, use) => {
  32 | 
  33 |         await use(new DashboardPage(page));
  34 |     },
  35 | 
  36 |     registrationPage: async ({page}, use) => {
  37 | 
  38 |         return use(new RegistrationPage(page));
  39 |     },
  40 | 
  41 |     // Category Page fixture -depends on dashboardPage fixture
  42 |     categoryPage: async ({page, dashboardPage}, use) => {
  43 | 
  44 |         await dashboardPage.hoverOnManageLink();
  45 |         const newPage = await dashboardPage.clickOnManageCategoriesLink();
  46 | 
> 47 |         const categoryPage = new CategoryPage(newPage);
     |                              ^ ReferenceError: CategoryPage is not defined
  48 | 
  49 |         await use(categoryPage); // test runs here
  50 | 
  51 |         // Teardown — runs after test finishes, even on failure
  52 |         if (!newPage.isClosed()) {
  53 |             await newPage.close();
  54 |         }
  55 |         await page.bringToFront();
  56 |     }
  57 | 
  58 | })
  59 | 
  60 | export {test, expect}
```