Circularity
===

A motion poem using random number generation and velocity applied to circles...


**Table of Contents**


- [Prerequisites](#prerequisistes)
- [Installation](#installation)
- [Overview](#overview)
- [Lesson Steps](#lesson-steps)
	- [TODO 1: Draw a circle](#todo-1--draw-a-circle)
	- [TODO 2: Reposition the circle](#todo-2--reposition-the-circle)
	- [TODO 3: 5 circles](#todo-3--5-circles)
	- [TODO 4: Arrays](#todo-4--arrays)
	- [TODO 5: Loops](#todo-5--loops)
	- [TODO 6: Bonus Challenge](#todo-6--bonus-challenge)

## Prerequisites
* Make sure your github account is linked to Greenlight
* You have a coding workspace. You can follow instructions found [here](https://github.com/OperationSpark/github-ide-setup/blob/master/README.md) to create an online coding workspace in Codenvy or offline using VS Code.
* You have the `os` tool installed. To verify if you have the `os` tool installed, go to the bash terminal in your coding workspace and type in the command: `os --version`. If you receive an error that says, `os install command not found` the opspark CLI is not installed. To install it, enter the command `npm intall -g opspark` in your bash terminal. When the installation is complete try `os --version` again.

## Installation
* go to your bash terminal and type in the command `os install`. Hit enter.
* If prompted, login with your github credentials
* Use your arrow keys to highlight your course and hit enter. hit enter again to confirm.
* Use your arrow keys to highlight `circularity` and hit enter. hit enter again to confirm.
* open up the index.html file and press Run at the top of your workspace. You will be editing this file.

## Overview

The portrait of the programmer as a young artist continues, using random number generation, color, and velocity applied to circles in this little motion poem. Using the draw line API, you'll create a cool randomized piece of art. 

Some concepts you'll practice and learn:
* Drawing with CreateJS and our draw utility.
* Leveraging the power of built-in and 3rd party API (DRY), like Math and opspark-draw.
* Variable declaration and initialization.
* Function invocation and passing arguments to functions.
* Looping.
* Conditional statements - making decisions in code.
* Recognizing code blocks.
* Calculating coordinates in a cartesian system.
* Calculating boundaries.
* Animating.

Note that **this app will run _in a web browser_**, preferably Chrome.

# Lesson Steps

## Run the program
Open the `index.html` file and follow the instructions below to run your program:
- **Cloud9**: at the top of your window, click the **Preview** button. Then, in the top right corner of the preview window, click **Pop Out Into New Window**

All coding will be done in the `js/init.js` file.

# Circularity

## TODO 1: Draw a circle

```js
var circle = draw.randomCircleInArea(canvas, true, true, '#999', 2);
view.addChild(circle); 
```

For this project, you have been provided with the 2 functions above to will help you create a beautiful animation: 
- `draw.randomCircleInArea` creates a new circle drawing and creates all of the data associated with that new circle. The data we care about are the circle’s `x`, `y`, `velocityX`, `velocityY`, and `radius`. All of these values are stored together in an *object* which is returned by the function.
- `circle` stores the returned object with `circle.x`, `circle.y`, `circle.velocityX`, `circle.velocityY`, `circle.radius` properties.
- `view.addChild` takes the `circle` object we just created and makes it visible. Without this step, we would have the data for the circle, but it would not be rendered. 

**CODE**: Open the `js/init.js` file if you haven't already done so. Below the `PROGRAM SETUP` area add the two lines of code above. Save your `js/init.js` file and refresh the preview and you will see a circle on your screen.

## TODO 2: Reposition the circle

Now lets get the ball moving! We can use the same math from bouncing box to recalculate the new position of the circle. In bouncing box we did the following:

```js
positionX = positionX + speed;
```

In this project, the data is stored in a single object in the `circle` variable rather than in multiple variables:
- Instead of `positionX` we have `circle.x` (and `circle.y`)
- Instead of `speed` we have `circle.velocityX` (and `circle.velocityY`)

**CODE**: Inside the `update` function's `{code block}`, adapt the variable math above to use the data stored in the `circle` variable to move the circle on each frame.

## TODO 3: 5 circles

In this step, we will expand the project and create multiple circles! This TODO will have 2 steps.

### Step 3.1) Draw 5 circles

**CODE** First, duplicate the code from TODO 1 so that you have a total of 5 circles drawn on your screen. Each circle should be stored in its own variable.

<details><summary>Hint</summary>
<p>

```js
var circle1 = draw.randomCircleInArea(canvas, true, true, '#999', 2);
view.addChild(circle); 

var circle2 = draw.randomCircleInArea(canvas, true, true, '#999', 2);
view.addChild(circle); 

//... the same thing above to create circle3, circle4, and circle5
```

</p>
</details>

### Step 3.2) Move 5 circles

**CODE** Now, duplicate your code from TODO 2 to move all 5 of your circles.

<details><summary>Hint</summary>
<p>

```js
circle1.x = circle1.x + circle1.velocityX;
circle1.y = circle1.y + circle1.velocityY;

circle2.x = circle2.x + circle2.velocityX;
circle2.y = circle2.y + circle2.velocityY;

//... the same thing above for circle3, circle4, and circle5
```

</p>
</details>


## TODO 4: Arrays

Expanding this project to 5 circles is quite easy and fairly quick by copying and pasting code. Expanding the project to 100 circles, however, would take a while.

The main issue is that we would need 100 separate variables that each contain the data for each circle. We would also need to have 100 copies of the code for creating and moving each circle. This sort of repetition presents an opportunity to program smarter, not harder by doing the following:
- Using an **Array** will enable us to better manage large quantities of data that all need to be treated the same.
- Using **loops** will enable us to more efficiently repeat code.

This TODO will introduce Arrays and TODO 5 will introduce Loops. This TODO will have multiple steps.

### Step 4.1) Introduce Arrays to manage data

The first step is to create an Array that will hold all of the circle objects.

**CODE**: First, in the `PROGRAM SETUP` area and above your code for drawing your circles, declare a new array called `circles`. Remember, the syntax for creating an array is:

```js
var myArray = [];
```

### Step 4.2) Push every circle into the Array

Now we need to add each circle object into the `circles` Array. The syntax for pushing a variable into an Array is this:

```js
myArray.push(value);
```

**CODE:** Then, for each circle that you draw and add to the `view`, push that `circle` variable into the `circles` array. 

<details><summary>Hint</summary>
<p>

```js
// you should already have these two lines
var circle1 = draw.randomCircleInArea(canvas, true, true, '#999', 2);
view.addChild(circle1); 

// add this line below
circles.push(circle1); 

// do the same for each of your circle variables
```

</p>
</details>

## TODO 5: Loops

Ok so big whoop, our data is now in Array. But haven't we just created an additional variable instead of getting rid of variables? Well... yes, but when we introduce a loop, all of those extra variables will go away.

Remember, to create a loop you can follow the example below. This loop will start counting at 1, count up by 1s and stop counting *after* 10 (at 11 it won't run) for a total of 10 loops.

```js
for (var count = 1; count <= 10; count++) { 
	// code block for loop 
}
```

### Step 5.1) Use loops to draw 100 circles

**CODE**: *Replace* your repetitive code that draws and adds circles to the `view` with a `for` loop that runs 100 times. You can use the `{code block}` below for your loop:

(Note: completing this step will cause your circles to stop moving. We'll get to that in the next step)

```js
{
	// code block for the for loop
	var circleX = draw.randomCircleInArea(canvas, true, true, '#999', 2);
	view.addChild(circleX); 
	circles.push(circleX); 
}
```

We can keep using the same variable `circleX` over and over because we only really need to put our new circle object in that variable for a few lines of code. After the new circle object is pushed into the `circles` Array, we can safely overwrite the `circleX` variable with the next circle object on the next loop.

<details><summary>Hint</summary>
<p>

```js
for (var count = 1; count <= 100; count++) { 
	// code block for the for loop
	var circleX = draw.randomCircleInArea(canvas, true, true, '#999', 2);
	view.addChild(circleX); 
	circles.push(circleX); 
}
```

</p>
</details>
### Step 5.2) Iterate with loops to reduce repetition

As I mentioned above, your circles won't be able to move now. That's because we have removed the variables `circle1`, `circle2`, etc... and replaced them with the Array `circles`.

The most straightforward (but repetitive and tiresome) approach to fixing this would be to do the following:

```
circles[0].x = circles[0].x + circles[0].velocityX;
circles[0].y = circles[0].y + circles[0].velocityY;

circles[1].x = circles[1].x + circles[1].velocityX;
circles[1].y = circles[1].y + circles[1].velocityY;

// do this for circles[2], circles[3], ... circles[99]
```

Let me briefly explain the code above:
* We use **Bracket Notation** to access the one circle at a time from the `circles` Array. For example, `circles[0]` will give us the first circle object in the Array.
* Each value in the Array is an object so we then use **Dot Notation** to access/modify the `.x` , `.y`, `.velocityX`, and `.velocityY` properties.
* The code above is repeated for every value in the `circles` Array from index 0 to index 99.

Obviously, doing this 100 times would be incredibly time consuming and inefficient. We want to work smarter, not harder by using loops!

**CODE**: In the `update` function's `{code block}`, *replace* your repetitive code that moves your circles with a `for` loop. The loop should run once for each index/value in the `circles` array. 

You can use the code block below, however, you will need to replace the `"?"` so that the computer changes which circle is being moved on each loop.
```js
{
	// code block for the for loop
	circles["?"].x = circles["?"].x + circles["?"].velocityX;
	circles["?"].y = circles["?"].y + circles["?"].velocityY
}
```

<details><summary>Hint</summary>
<p>

```js
for (var i = 0; i <= circles.length-1; i++) { 
	circles[i].x = circles[i].x + circles[i].velocityX;
	circles[i].y = circles[i].y + circles[i].velocityY
}
```
A few things to note about this solution:
- The loop starts counting with `i = 0`, the first index of every Array.
- The loop increases `i` by `1` since indexes of an Array increase by 1.
- The loop stops after `i = circles.length-1`, the last index of the `circles` Array.
- `circles[i]` accesses a different value from the `circles` array depending on the value of `i`
</p>
</details>

## TODO 6: Bonus Challenge

We have created the outline for a function called `game.checkCirclePosition`. The purpose of this function is to take a circle object and make sure that it doesn't leave the boundaries of the board. 

This TODO has 2 steps. Make sure to complete them all before moving on.

### Step 6.1) Call `game.checkCirclePosition` on each of your circles

**CODE:** Inside the `update` function's `{code block}` and inside the `for` loop's `{code block}`, call `game.checkCirclePosition()`  on each circle in the `circles` array, like so:

```javascript
game.checkCirclePosition(circles[i]);
```

**Save your code and refresh your program.**

At this point you'll notice that the circles only come back if they exit through the right side of the screen. In the next part, we'll fix this.

### Step 6.2) Complete the `game.checkCirclePosition()` Function

Currently, the function contains the following code:
```javascript
game.checkCirclePosition = function(circle) {
	// if the circle has gone past the RIGHT side of the screen then place it on the LEFT
	if (circle.x > canvas.width) {
		circle.x = 0;
	}
	// ...
}
```

Let me briefly explain the code above:
- The parameter `circle` is the variable used to hold a circle object that can be given to the function. 
- Upon receiving a `circle`, the function checks to see if that `circle` has drifted beyond the right edge of the screen (`circle.x > canvas.width`).
- If it has, move the received `circle` to the left edge of the screen (`circle.x = 0`). 

The `canvas` represents the blank screen and allows us to add drawings to it. The canvas has 2 very important *properties*:
- `canvas.width` is the maximum x-coordinate on the screen.
- `canvas.height` is the maximum y-coordinate on the screen.

The minimum x and y coordinates are `0` and `0`. This is called the origin, where the x-axis and y-axis intersect at 0, and is always located in the top left corner of the browser window. 

<img src="img/screenBounds.png" height="300px">

**CODE:** Add additional `if` statements to check the other three sides of the screen. Your Function should look like this:

<details> <summary> Right Side Hint </summary>
<p>

```js
game.checkCirclePosition = function(circle) {
	// code that checks the other sides 
	if (circle.x < 0) {
		circle.x = canvas.width
	}
	// code that checks the other sides 
}
```
</p>
</details>

<details> <summary> Bottom Side Hint </summary>
<p>

```js
game.checkCirclePosition = function(circle) {
	// code that checks the other sides 
	if (circle.y > canvas.height) {
		circle.y = 0;
	}
	// code that checks the other sides 
}
```
</p>
</details>

<details> <summary> Top Side Hint </summary>
<p>

```js
game.checkCirclePosition = function(circle) {
	// code that checks the other sides 
	if (circle.y < 0) {
		circle.y = canvas.height;
	}
	// code that checks the other sides 
}
```
</p>
</details>

### Step 6.3) CHALLENGE: 

The circle is centered around its own `x` and `y` position. You'll notice that the code above causes the circles to suddenly disappear and reappear at the edges. It would be nicer if the circles smoothly drifted off, and back on, the screen. 

To find the outer right edge of the circle, we can use the `circle.radius` property like so:

```javascript
circle.x + circle.radius;
```

**CODE:** Make the circle more smoothly exit and enter the screen by modifying your `if` statements to include the circle.radius property

<details><summary> Hint </summary>
<p>

```js
if (circle.x + circle.radius > canvas.width) {
	circle.x = 0 - circle.radius;
}
if (circle.x - circle.radius < 0) {
	circle.x = canvas.width + circle.radius;
}

if (circle.y + circle.radius > canvas.height) {
	circle.y = 0 - circle.radius;
}
if (circle.y - circle.radius < 0) {
	circle.y = canvas.height + circle.radius;
}
```
</p>
</details>

Congrats!

&copy; Operation Spark 2015
