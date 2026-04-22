const hobby = {
name: "Painting",
isIndoor: true,
weeklyHours: 5,
tools: ["paintbrush", "canvas", "acrylic paints"],

getHobbySummary(){
return `I enjoy ${this.name}. I spend ${this.weeklyHours} hours per week.`;
}

};

console.log(
`I enjoy ${hobby.name}. It's an indoor hobby. I spend about ${hobby.weeklyHours} hours per week using tools like ${hobby.tools.join(", ")}.`
);

console.log(hobby.getHobbySummary());