export interface Book {
    title: string;
    Author_name: string;
    description: string;
    groups: string[];
}

const books: Book[] = [
    {
        title: "The Pragmatic Programmer",
        Author_name: "Andrew Hunt, David Thomas",
        description: "Practical advice for software developers.",
        groups: ["programming", "software", "career"]
    },
    {
        title: "Clean Code",
        Author_name: "Robert C. Martin",
        description: "Guide to writing readable and maintainable code.",
        groups: ["programming", "best-practices"]
    },
    {
        title: "You Don't Know JS",
        Author_name: "Kyle Simpson",
        description: "Deep dive into core mechanisms of JavaScript.",
        groups: ["javascript", "programming"]
    },
    {
        title: "Design Patterns",
        Author_name: "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
        description: "Classic patterns for object-oriented design.",
        groups: ["design", "architecture"]
    },
    {
        title: "Refactoring",
        Author_name: "Martin Fowler",
        description: "Improving the design of existing code.",
        groups: ["refactoring", "best-practices"]
    }
];

export default books;