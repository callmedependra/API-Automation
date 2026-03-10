This project uses Playwright API testing to interact with the Petstore API. 
It adds a new pet using the POST /pet endpoint and verifies the pet exists by retrieving it with GET /pet/{petId}.
The test validates inputs, sends the request, and confirms the pet was successfully created.
  

## Setup & Run
```bash
npm init playwright@latest   # install Playwright
npx playwright test          # run tests
npx playwright show-report   # view report