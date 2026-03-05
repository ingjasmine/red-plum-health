const posts = [

{title:"Yin-Yang Theory"},
{title:"Wu Xing (5 Element) Theory"},
{title:"Living in Accordance with the Seasons"},
{title:"Seasonal Produce in Sydney"},
{title:"Breakfast Recipes"},
{title:"The Importance of a Healthy Breakfast"},
{title:"The Anti-Inflammatory Diet"},
{title:"Anti-Aging Strategies"},
{title:"How to Optimize Digestion"},
{title:"Ancestor Worship"},
{title:"ADHD and Chinese Medicine"},
{title:"Happiness and Heart Health"},
{title:"Recurrent UTI"},
{title:"Getting Ready for Hayfever Season"},
{title:"Candida Overgrowth"},
{title:"Eating and Cooking for Perimenopause"},
{title:"Fertility for Men"},
{title:"Women's Health — The Jewel of TCM"}

];

const container=document.getElementById("blogCards");

if(container){

posts.forEach(post=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`
<h3>${post.title}</h3>
<a href="#">Read article</a>
`;

container.appendChild(card);

});

}