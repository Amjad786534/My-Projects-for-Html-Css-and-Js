CSS PROPERTIES

1\) color,backgroundcolor,hexadecimal color,RGBcolor

2\) universal selector,class selector,id selector,element selector

3\) Text-align (left,right,center) and text-decoration(underline,line-through,overline)

4\) font-weight, font-size,font-family

5\) a- absolute units: px 96px=1inch

6\) b- line-height and text-transform(uppercase,capitalize,lowercase)

7\) box model: height,width,border-width,border-style(solid/dashed/doted),border-color,in general border ....px style....color......,border-radius ,

   padding(left,right,top,bottom)or shortcut,margin(left,right,bottom,top)or shortcut

8\) display property: display(inline  take space required by element no margin/padding,boloc    take full space available in the width,inline-block

     similar to inline but we can set margin and padding and none.

9\) .hidden{display:none;)

10\) relative units: % ,rem,em,vw,vh
11) position: static,absolute,fixed,relative and z-index
12) background-image:url(); and background-size(cover,contain,auto)
13) one dimensional method to arrange layout of rows or coulmns is flexbox
flex properties: justify-content,align-items-,align-content,justify-items,flex-direction,flex-wrap
14) media queries:
15)Transition-property: defines trnsition btw to state of elements(tansition-property,transition-duration,tansition-timing-function,tansition-delay) in-short transition:font-size 2s ease-in-out 0.2s;
ie)
/* transition-property: transform; transition-duration: 1s;
transition-timing-function: ease;
transition-delay: 0s; */
/* transition: transform 2s ease 0s, background-color 2s ease 0s; */
/* transition: transform is ease, background-color 3s linear, scale 2s ease;
*/
transition: all 1s ease-in-out;
.box:hover {
transform: rotate(135deg);
 background-color: coral;
  scale: 2;
 }

16) Tansform: used to apply 2d or 3d transform to an element    transform:rotate(45deg); scale properties,translate properties,skew,animation
for media queries 455px sa chota phone 455px sa 720px let say tablets,720px sa 1080px comp ya lap
