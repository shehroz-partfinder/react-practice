#  ⚛ React Project ⚛

### Introduction

This project demonstrates basic React learning with small functionalities.

#### Prerequisites
> Make sure you have Node and Git installed on your machine.
> You can confirm this by running the following commands in your terminal:
> - node -v
> - git -v
>
> If the above commands show you versions, that's good: you already have Git and Node on your machine.


## Follow these exact steps to run this project on your machine

1: Clone the repository into a directory opened in any IDE by running the following command:
```
git clone https://github.com/shehrozshahidphpdev/react-practice.git
```

2: Install the necessary npm packages by running the following command in your root directory. If you are unfamiliar with npm, it's a package manager; check out the official docs of [npm](https://www.npmjs.com/).
```
npm i
```

3: For test data, use a local JSON server running on your machine. If you are unfamiliar with JSON Server, check out the official docs on npm: [JSON Server](https://www.npmjs.com/package/json-server).

```
npm install json-server
```

4: After installing JSON Server, make a `db.json` file in your root directory and define the data in it, like the example below:

```
{
  "$schema": "./node_modules/json-server/schema.json",
  "posts": [
    { "id": "1", "title": "a title", "views": 100 },
    { "id": "2", "title": "another title", "views": 200 }
  ],
  "comments": [
    { "id": "1", "text": "a comment about post 1", "postId": "1" },
    { "id": "2", "text": "another comment about post 1", "postId": "1" }
  ],
  "profile": {
    "name": "typicode"
  }
}
```

5: After this, run the following command to start the JSON server locally:
```
npx json-server db.json
```
This starts the server at http://localhost:3000. You should see:

6: Finally, we are all set up. Run the project with the following command:
```
npm run dev
```
After running the above command you can run the project in any browser on http://localhost:5173
