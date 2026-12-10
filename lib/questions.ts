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

  // Disney
  { category: C, text: "In The Little Mermaid, what is the name of Ariel's crab friend?", choices: ["Sebastian", "Flounder", "Scuttle", "Triton"] },
  { category: C, text: "Which Disney film is set in the city of Agrabah?", choices: ["Aladdin", "Mulan", "Hercules", "Tarzan"] },
  { category: C, text: "Who is the sea witch in The Little Mermaid?", choices: ["Ursula", "Maleficent", "Cruella de Vil", "Mother Gothel"] },
  { category: C, text: "In Beauty and the Beast, what is the name of the candelabra?", choices: ["Lumière", "Cogsworth", "Chip", "Gaston"] },
  { category: C, text: "What is the name of Elsa's sister in Frozen?", choices: ["Anna", "Belle", "Moana", "Rapunzel"] },
  { category: C, text: "Which demigod joins Moana on her voyage?", choices: ["Maui", "Hercules", "Tamatoa", "Pua"] },
  { category: C, text: "What kind of animal is Pumbaa in The Lion King?", choices: ["Warthog", "Meerkat", "Hyena", "Baboon"] },
  { category: C, text: "In Tangled, what is the name of Rapunzel's chameleon?", choices: ["Pascal", "Maximus", "Flynn", "Heihei"] },
  { category: C, text: "Which fairy is Peter Pan's companion?", choices: ["Tinker Bell", "Flora", "Merryweather", "Fauna"] },
  { category: C, text: "In Zootopia, what kind of animal is Judy Hopps?", choices: ["Rabbit", "Fox", "Sloth", "Sheep"] },
  { category: C, text: "What does Cinderella leave behind at the ball?", choices: ["A glass slipper", "A tiara", "A glove", "A necklace"] },
  { category: C, text: "Who is the villain in One Hundred and One Dalmatians?", choices: ["Cruella de Vil", "Madame Medusa", "Lady Tremaine", "Ursula"] },
  { category: C, text: "What is the name of Disney's flying baby elephant?", choices: ["Dumbo", "Babar", "Horton", "Jumbo"] },
  { category: C, text: "In Up, how does Carl make his house fly?", choices: ["Thousands of balloons", "A hot-air engine", "A giant kite", "Rocket boots"] },
  { category: C, text: "What is the name of the little dragon who guards Mulan?", choices: ["Mushu", "Cri-Kee", "Khan", "Shan Yu"] },
];
