# APIs: how systems talk

> **Goal:** Call an API and find out which side failed.
>
> **At work:** The store stopped calculating delivery prices. Support calls the delivery company's API, gets a 500 error and opens a ticket with the right company.

## Do this

1. Install **Postman**. It calls APIs without code.
2. Call `https://brasilapi.com.br/api/cep/v2/88010400`
3. Change the number. Then change the path. Write down the status code each time.
4. Paste the message below and solve the 5 cases.

## Paste this

```
Train me to find API problems. Show me one broken request at a time:
method, URL, headers, body, status code and response.
Do 5, each with a different cause. I explain what is wrong and whose
fault it is: the client or the server. Give hints, not answers.
```

## Done when

You solved the 5 cases and can explain 200, 400, 401, 404 and 500.
