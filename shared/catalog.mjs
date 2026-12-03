const groups = {
  "bollywood-women":["Janhvi Kapoor","Deepika Padukone","Alia Bhatt","Katrina Kaif","Kareena Kapoor Khan","Kiara Advani","Kriti Sanon","Shraddha Kapoor","Priyanka Chopra","Anushka Sharma"],
  "bollywood-men":["Shah Rukh Khan","Hrithik Roshan","Ranbir Kapoor","Ranveer Singh","Shahid Kapoor","Vicky Kaushal","Varun Dhawan","Sidharth Malhotra","Aditya Roy Kapur","Ayushmann Khurrana"],
  "hollywood-women":["Jenna Ortega","Zendaya","Emma Watson","Margot Robbie","Scarlett Johansson","Ana de Armas","Florence Pugh","Anne Hathaway","Natalie Portman","Elizabeth Olsen"],
  "hollywood-men":["Timothée Chalamet","Tom Holland","Chris Hemsworth","Henry Cavill","Ryan Gosling","Michael B. Jordan","Robert Pattinson","Keanu Reeves","Pedro Pascal","Tom Cruise"],
  "south-women":["Rashmika Mandanna","Samantha Ruth Prabhu","Nayanthara","Sai Pallavi","Trisha Krishnan","Tamannaah Bhatia","Kajal Aggarwal","Pooja Hegde","Keerthy Suresh","Anushka Shetty"],
  "south-men":["Allu Arjun","Prabhas","Ram Charan","N. T. Rama Rao Jr.","Mahesh Babu","Dulquer Salmaan","Vijay Deverakonda","Suriya","Dhanush","Vikram (actor)"],
  "india-creators-women":["Prajakta Koli","Kusha Kapila","Dolly Singh","Komal Pandey","Barkha Singh","Shirley Setia","Ankush Bahuguna","Niharika NM","Aashna Shroff","Masoom Minawala"],
  "india-creators-men":["Bhuvan Bam","Ajey Nagar","Ashish Chanchlani","Amit Bhadana","Harsh Beniwal","Tanmay Bhat","Zakir Khan (comedian)","Ranveer Allahbadia","Gaurav Chaudhary","Abhishek Upmanyu"],
  "global-creators":["Marques Brownlee","Jimmy Donaldson","Lilly Singh","Emma Chamberlain","Zach King","Khaby Lame","Liza Koshy","Rhett McLaughlin","Link Neal","Jacksepticeye"]
};
groups["india-creators-women"][6]="MostlySane"; // replaced below with a different creator to avoid duplicate identity
groups["india-creators-women"][6]="Srishti Dixit";
export const labels={"bollywood-women":"Bollywood actresses","bollywood-men":"Bollywood actors","hollywood-women":"Hollywood actresses","hollywood-men":"Hollywood actors","south-women":"South cinema actresses","south-men":"South cinema actors","india-creators-women":"Indian female creators","india-creators-men":"Indian male creators","global-creators":"International creators","mixed-women":"Global mixed · women","mixed-men":"Global mixed · men","mixed":"Global mixed · everyone"};
export const catalog=Object.entries(groups).flatMap(([category,names])=>names.map((name,i)=>({id:category+"-"+(i+1),name:name.replace(/ \(.*\)$/,""),wikiTitle:name,category,profession:category.includes("creators")?"Content creator":category.endsWith("women")?"Actress":"Actor"})));
export function eligible(category){return catalog.filter(p=>category==="mixed"||p.category===category||(category==="mixed-women"&&p.category.endsWith("-women"))||(category==="mixed-men"&&p.category.endsWith("-men")));}
export const byId=Object.fromEntries(catalog.map(p=>[p.id,p]));
