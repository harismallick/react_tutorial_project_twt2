## Project Notes

### Basics refresher

- A react component is any function that returns jsx code.
- Components are labelled in Pascal case.
- Good practice to separate jsx, css into separate folders withing src, to keep things organised.
- In nextjs, doing the above is mandatory.

### React Router Dom

- This library enables navigating through different react components like traditional HTML pages.

#### 1. The Core Setup Components
To get started, you need to wrap your app and define your routes.

- BrowserRouter: The top-level wrapper that stores the current location in the browser's address bar and uses the browser's built-in history stack.
- Routes: A container that looks through all its child routes to find the best match for the current URL.
- Route: Maps a specific path to an element (your component).

```js
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/movies/:id" element={<MovieDetail />} />
  </Routes>
</BrowserRouter>
```

#### 2. Navigating Between Pages

There are two primary ways to move between pages: Declarative (clicking a link) and Programmatic (after an action like a form submission).

##### Declarative: The &lt;Link&gt; Component
**Never use a standard &lt;a href="..."&gt; tag** in React Router; it refreshes the whole page. Use <Link> to update the URL without a reload.

````js
import { Link } from "react-router-dom";

<Link to="/movies/123">View Movie</Link>
````
##### Programmatic: The useNavigate Hook
If you need to redirect a user after an event (like clicking a button or finishing a search), use the useNavigate hook.

```js
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  const onSearch = () => {
    // Logic here...
    navigate("/search-results");
  };

  return <button onClick={onSearch}>Search</button>;
}
```

#### 3. Accessing URL Data

Often, you need to grab information directly from the URL.

useParams: Extracts dynamic parameters from the URL (like an ID).

URL: /movies/42 → Code: const { id } = useParams(); // id is "42"

useSearchParams: Used for query strings (the stuff after the ?).

URL: /search?q=shrek → Code: const [searchParams] = useSearchParams(); const query = searchParams.get("q");

### Environment variables

- Create a .env file with variables starting with "VITE_" or "REACT_", depending on how you initialised the react project.
- To access these variables in your code, write the following:
```js

const APIKEY = import.meta.env.VITE_API_KEY
const BASEURL = import.meta.env.VITE_BASE_URL
```

### Context management

- A context will allow state to be globally available to anything that's within the provided context.
- const x = createContext() is used to initialise a context instance.
- useContext(x) is use the created context.
- Create a wrapper function to provide this context to a heirarchy of components.
- Examply wrapper function:

```jsx
export const ContextProvider = ({ children }) => {}
```

- children is a reserved prop of any component that you create.
- Children are anything that fall inside the context component that is rendered.
- By wrapping the return statement of App.jsx with MovieProvider, all the context variables and methods from said context are now available to all the components in App.jsx.
- 