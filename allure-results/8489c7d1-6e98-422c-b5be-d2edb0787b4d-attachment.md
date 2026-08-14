# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression\manage-courses-test.spec.js >> Manage Course >> Courses all actions test with excel
- Location: tests\regression\manage-courses-test.spec.js:76:10

# Error details

```
TypeError: dashboardPage.clickOnManageButton is not a function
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
  - generic [ref=e27]:
    - generic [ref=e28]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e29]
      - heading "©2023 All rights reserved" [level=2] [ref=e30]
    - generic [ref=e31] [cursor=pointer]:
      - link [ref=e32]:
        - /url: https://youtube.com/MukeshOtwani
      - link [ref=e36]:
        - /url: https://twitter.com/MukeshOtwani
      - link [ref=e39]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
      - link [ref=e42]:
        - /url: https://www.facebook.com/groups/256655817858291
```

# Test source

```ts
  1   | import {test,expect} from "../../fixture/fixture.js"
  2   | 
  3   | import { CategoryPage } from "../../pages/category.page.js";
  4   | 
  5   | import { readExcel } from "../../utils/read-excel.js"
  6   | 
  7   | import courseData from "../../testdata/json/course.json"
  8   | 
  9   | const excelRows = readExcel("./testdata/excel/course.xlsx", "Course")
  10  | 
  11  | //object
  12  | const excelCourseData = 
  13  | {
  14  |     courseName: excelRows[0].courseName,
  15  | 
  16  |     thumbnailPath: excelRows[0].thumbnailPath,
  17  | 
  18  |     description: excelRows[0].description,
  19  | 
  20  |     instructorName: excelRows[0].instructorName,
  21  | 
  22  |     price: excelRows[0].price,
  23  | 
  24  |     category: excelRows[0].category,
  25  | 
  26  |     dates: 
  27  |     [
  28  |         { month: excelRows[0].date1Month, year: excelRows[0].date1Year, date: excelRows[0].date1Date },
  29  |         { month: excelRows[0].date2Month, year: excelRows[0].date2Year, date: excelRows[0].date2Date }
  30  |     ]
  31  | }
  32  | 
  33  | 
  34  | test.describe("Manage Course",()=>{
  35  | 
  36  |     test("Courses all actions test", async ({page,loggedInUserAndLogout,dashboardPage,coursePage})=>
  37  |     {
  38  | 
  39  |         await dashboardPage.clickOnManageButton();
  40  | 
  41  |         await dashboardPage.clickOnManageCourse()
  42  | 
  43  |         await coursePage.clickOnAddNewCourse()
  44  | 
  45  |         await coursePage.enterCourseName(courseData.courseName)
  46  | 
  47  |         await coursePage.uploadFile(courseData.thumbnailPath)
  48  | 
  49  |         await coursePage.enterCourseDescription(courseData.description)
  50  | 
  51  |         await coursePage.enterTrainerName(courseData.instructorName)
  52  | 
  53  |         await coursePage.enterPrice(courseData.price)
  54  | 
  55  |         await coursePage.selectCurrentMonth()
  56  | 
  57  |         await coursePage.selectDates(courseData.dates[0].month,courseData.dates[0].year,courseData.dates[0].date)
  58  | 
  59  |         await coursePage.selectNextMonth()
  60  | 
  61  |         await coursePage.selectDates(courseData.dates[1].month,courseData.dates[1].year,courseData.dates[1].date)
  62  | 
  63  |         await coursePage.clickOnCategory(courseData.category)
  64  | 
  65  |         await coursePage.clickOnSave()
  66  | 
  67  |         await expect(coursePage.courseRow(courseData.courseName)).toBeVisible()
  68  | 
  69  |         await coursePage.clickOnDeleteButton(courseData.courseName)
  70  | 
  71  |         await expect(coursePage.courseRow(courseData.courseName)).not.toBeVisible()
  72  | 
  73  | 
  74  |     })
  75  | 
  76  |      test("Courses all actions test with excel", async ({page,loggedInUserAndLogout,dashboardPage,coursePage})=>
  77  |     {
  78  | 
> 79  |         await dashboardPage.clickOnManageButton();
      |                             ^ TypeError: dashboardPage.clickOnManageButton is not a function
  80  | 
  81  |         await dashboardPage.clickOnManageCourse()
  82  | 
  83  |         await coursePage.clickOnAddNewCourse()
  84  | 
  85  |         await coursePage.enterCourseName(excelCourseData.courseName)
  86  | 
  87  |         await coursePage.uploadFile(excelCourseData.thumbnailPath)
  88  | 
  89  |         await coursePage.enterCourseDescription(excelCourseData.description)
  90  | 
  91  |         await coursePage.enterTrainerName(excelCourseData.instructorName)
  92  | 
  93  |         await coursePage.enterPrice(excelCourseData.price)
  94  | 
  95  |         await coursePage.selectCurrentMonth()
  96  | 
  97  |         await coursePage.selectDates(excelCourseData.dates[0].month,excelCourseData.dates[0].year,excelCourseData.dates[0].date)
  98  | 
  99  |         await coursePage.selectNextMonth()
  100 | 
  101 |         await coursePage.selectDates(excelCourseData.dates[1].month,excelCourseData.dates[1].year,excelCourseData.dates[1].date)
  102 | 
  103 |         await coursePage.clickOnCategory(excelCourseData.category)
  104 | 
  105 |         await coursePage.clickOnSave()
  106 | 
  107 |         await expect(coursePage.courseRow(excelCourseData.courseName)).toBeVisible()
  108 | 
  109 |         await page.waitForTimeout(5000)
  110 | 
  111 |         await coursePage.clickOnDeleteButton(excelCourseData.courseName)
  112 | 
  113 |         await expect(coursePage.courseRow(excelCourseData.courseName)).not.toBeVisible()
  114 | 
  115 | 
  116 |     })
  117 | 
  118 | 
  119 | })
```