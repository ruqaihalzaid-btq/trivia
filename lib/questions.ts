export type Category = "Entertainment: Cartoon & Animations";

export type Question = {
  category: Category;
  text: string;
  /** The first choice is the correct answer. */
  choices: [string, string, string, string];
};

export const CATEGORIES: Category[] = ["Entertainment: Cartoon & Animations"];

const C: Category = "Entertainment: Cartoon & Animations";

/** Dummy local questions. Each round draws 5 at random. */
export const QUESTIONS: Question[] = [
  { category: C, text: "What is the name of the toy cowboy in Toy Story?", choices: ["Woody", "Buzz", "Jessie", "Slinky"] },
  { category: C, text: "Which studio made Spirited Away?", choices: ["Studio Ghibli", "Pixar", "DreamWorks", "Toei Animation"] },
  { category: C, text: "What is SpongeBob SquarePants' job at the Krusty Krab?", choices: ["Fry cook", "Cashier", "Manager", "Delivery driver"] },
  { category: C, text: "In which year was Snow White and the Seven Dwarfs released?", choices: ["1937", "1940", "1928", "1950"] },
  { category: C, text: "In which town do The Simpsons live?", choices: ["Springfield", "Shelbyville", "Quahog", "South Park"] },
  { category: C, text: "What is the name of the snowman in Frozen?", choices: ["Olaf", "Sven", "Kristoff", "Hans"] },
  { category: C, text: "Which character starred in the 1928 short Steamboat Willie?", choices: ["Mickey Mouse", "Bugs Bunny", "Felix the Cat", "Popeye"] },
  { category: C, text: "What kind of fish is Dory in Finding Nemo?", choices: ["Blue tang", "Clownfish", "Angelfish", "Pufferfish"] },
  { category: C, text: "What is the name of the gang's van in Scooby-Doo?", choices: ["The Mystery Machine", "The Ghost Wagon", "The Clue Cruiser", "The Snack Shack"] },
  { category: C, text: "What was the first fully computer-animated feature film?", choices: ["Toy Story", "Shrek", "A Bug's Life", "Antz"] },
  { category: C, text: "Who is Simba's father in The Lion King?", choices: ["Mufasa", "Scar", "Rafiki", "Zazu"] },
  { category: C, text: "Who created Tom and Jerry?", choices: ["William Hanna and Joseph Barbera", "Chuck Jones and Tex Avery", "Walt Disney and Ub Iwerks", "Max and Dave Fleischer"] },
];
