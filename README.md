# A5

## Authors

Names: Nathan Nguyen

Emails: nathahn9@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

https://youtu.be/LDTEMsAlqKg

## Project Basics

1. What framework(s) did you use?
   - I used Next.js, a full-stack React web framework. I chose this over Angular as I have more experience with it, and because I frequently use it for work, so its nice to continue building experience with it.

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
   - Since this is a NextJS based app to run it locally follow these commands starting from the root:
     - cd anime-list
     - npm install
     - npm run build
     - npm run start
   - Note: you can also skip the build and start portions and just run "npm run dev" after installing the packages

3. How long, in hours, did it take you to complete this assignment?
   - Saturday (11/28/2026) ~3 hours
     - Looked into available APIs and chose one. Then worked on design and planning for a web app to incorporate this (used figma). I then created a NextJS boilerplate to work from
   - Sunday (11/29/2026) ~4 hours
     - Tailwind / CSS theme tokens, implemented the header and app shell components. Started work on AniList API layer.
   - Thursday (12/3/2026) ~4 hours
     - Created multiple components: AnimeCardBadge, AnimeCard, and AnimeGrid. These components are currently seen on the Home page as a grid of cards that can be clicked to navigate to the /anime/[id] page (not implemented yet)
   - Friday (12/4/2026) ~6 hours
     - Finished the /anime/[id] page by creating the AnimeHero, AnimeInfo, AnimeDetailsCard, AnimeBadge, and AnimePill components, then formatting them into the /anime/[id]/page.tsx page.
   - Saturday (12/5/2026) ~6 hours
     - Added relations edge to our getAnimeById query so that we can show related anime on the anime page (reused our AnimeGrid component for that)
     - Spent rest of time working on the search bar component
   - Sunday (12/6/2026) ~3 hours
     - Finished search bar component, then worked on README and demo recording

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
   - General
     - https://nextjs.org/docs
     - https://nextjs.org/docs/app/api-reference/functions/use-params
     - https://nextjs.org/docs/app/getting-started/project-structure
     - https://nextjs.org/docs/app/getting-started/route-handlers
     - https://nextjs.org/docs/app/getting-started/linking-and-navigating
     - https://docs.anilist.co/
     - https://docs.anilist.co/guide/graphql/
     - https://anilist.co/graphiql
     - https://docs.anilist.co/guide/graphql/queries/media
     - https://developer.apple.com/design/human-interface-guidelines/design-principles
   - AI
     - Asked Claude to help with some CSS formatting, specifically in relation to grid (as I'm not too familiar with that type of formatting)
       - Also used it to help with other minor styling/formatting like positioning
     - Asked Claude to help with my useEffect() seen in the search component. Specifically I used it to help me debug when I was running into problems and to also help with the dropdown menu (it recommended debouncing and aborting which I then implemented)

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
   - Did this assignment solo, so I didn't consult with any classmates or individuals.

## Requirements

### Overall

6. How many assignment points do you believe you completed (replace the \*'s with your numbers)?

12/10

- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling

7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
   - I actually didn't use any premade components. I created and styled everything myself. In my globals.css I created a color theme with various different color variables. I used google fonts (next/font/google) to change the default to an Inter and Sora font (as seen in globals.css and my layout.tsx). As for other CSS property these are seen all throughout my components where I added margins, padding, borders, radii, text sizing, text weight, etc. Though these CSS properties are not found in a specific .css file because I did it using Tailwind CSS directly in the components

### Part 2: Basic features

In a couple of sentences each, describe your app's ...

8. re-usable components.
   - My app features several reusable components:
     - On both pages there is a header navigation component that is seen allowing users to navigate to the home page
       - Note that I only technically used this element once since its featured in the layout.tsx which applies to all pages
     - On both pages there are also clickable Anime Card components, though these are contained within an AnimeGrid component that is used 3 times in total (twice on the home page and once on the anime page)
       - Users can click on these cards to navigate to that specific anime's page

9. pages.
   - My app features two pages:
     - A Home page where users see a grid of cards for trending and top-rated anime, as well as a search bar to search for anime
     - An Anime page which can be navigated to by clicking on the anime cards or searching directly for through the search bar. This page shows detailed information about the anime as well as related anime cards the user can click.

10. interactive feature(s).
    - There are 4 interactive features seen on the app:
      - Users can input text into the search bar seen on the home page, doing so will show a list of animes matching that text (this updates as they type).
      - Users can then select anime from the list that appears from the search bar to navigate to that anime's page
      - Users can also interact with the app by clicking on the displayed anime cards which navigates them to that anime's respective page, these cards are found on the home page and anime pages
      - Users can select the AnimeList or Discover buttons in the top header bar to navigate to the home page

### Part 3: Advanced feature

11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
    - The advanced feature I implemented was "Fetch data from a public API" this is a GraphQL API provided by AniList. I used this throughout my application to fetch anime data and its usage can be seen on my home page where I use it to get trending and top-rated anime to display as cards, in the search bar to display anime according to the user's query, and on the anime page to display anime related to the one currently being viewed. This meaningfully impacts the user experience because it gives visuals and in-depth info about each anime like rating, format, number of episodes, genres, season, studio, duration, description, and its current status. It also allows users to find anime related to the one they are interested in. The search bar is also a nice touch as it automatically filters out unrelated anime, and only shows anime relevant to what they are currently searching.

### Part 4: Design & accessibility

12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
    - The two design principles I chose to demonstrate in my app are:
      - User Experience Design
        - Since I designed my app to be viable on mobile devices, I chose to keep Apples HIG in mind (because im more familiar with iOS). Specifically I focused on Agency, Familiarity, and Simplicity. I demonstrated Agency by not locking the user to certain features, I allow them to either search for animes directly, or they can navigate to animes by clicking on the displayed cards allowing them to use my app in two different ways. Throughout the design of my app I also focused on familiarity, building and styling features in ways that are familiar to the user because they are commonly seen across other applications they would have interacted with, these features are things like the search bar, header navigation, clickable cards, etc. I also styled these features simply, in such a way that makes each feature appear aesthetically pleasing but also making their functionality clear and direct to the user.
      - Responsive Site Design
        - When creating my app I made sure that all of my components, formatting, and layout were responsive, ensuring the aesthetic and functionality of my app on all devices. I did this using flexbox, grid, and sm:, md;, and lg: when styling my components. This allows my components to automatically change their layout/format according to the device's screen size supporting browser, tablet, and mobile devices. This matters because it broadens the app's user base by allowing for people across a multitude of devices to access and utilize it.
