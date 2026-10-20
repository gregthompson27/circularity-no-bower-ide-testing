// Drawing, motion, and app support for the Circularity lesson.
// CreateJS provides the canvas display objects and animation ticker.
(function (window) {
    'use strict';

    var settings = window.circularitySettings;
    var opspark = window.opspark = window.opspark || {};

    function randomIntBetween(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    opspark.draw = {
        randomCircleInArea: function (area, randomizeAlpha, addCross, borderColor, borderThickness, props) {
            props = props || {
                radius: randomIntBetween(settings.minRadius, settings.maxRadius),
                color: 'rgb(' + [randomIntBetween(0, 255), randomIntBetween(0, 255), randomIntBetween(0, 255)].join(',') + ')',
                x: randomIntBetween(0, area.width),
                y: randomIntBetween(0, area.height)
            };
            var circle = new createjs.Shape();
            var graphics = circle.graphics;
            if (borderColor) {
                graphics.beginFill(borderColor).drawCircle(0, 0, props.radius + (borderThickness || 1)).endFill();
            }
            graphics.beginFill(props.color).drawCircle(0, 0, props.radius).endFill();
            if (addCross) {
                graphics.setStrokeStyle(2).beginStroke(borderColor || '#000')
                    .moveTo(-props.radius, 0).lineTo(props.radius, 0)
                    .moveTo(0, -props.radius).lineTo(0, props.radius).endStroke();
            }
            circle.radius = props.radius;
            circle.x = props.x;
            circle.y = props.y;
            if (randomizeAlpha || addCross) circle.alpha = Math.random();
            return circle;
        },

        fps: function (color) {
            var label = new createjs.Text('-- fps', 'bold 15px Arial', color || '#FFF');
            label.update = function () {
                label.text = Math.round(createjs.Ticker.getMeasuredFPS()) + ' fps';
            };
            return label;
        }
    };

    opspark.racket = {
        physikz: {
            addRandomVelocity: function (body, area, multiplierX, multiplierY) {
                var targetX = randomIntBetween(0, area.width);
                var targetY = randomIntBetween(0, area.height);
                var angle = Math.atan2(Math.abs(targetY - body.y), Math.abs(targetX - body.x));
                body.rotation = angle;
                body.rotationalVelocity = randomIntBetween(1, 3) * (Math.random() < 0.5 ? -1 : 1);
                body.velocityX = Math.cos(angle) * Math.random() * (multiplierX || settings.velocityX) * (targetX > body.x ? 1 : -1);
                body.velocityY = Math.sin(angle) * Math.random() * (multiplierY || settings.velocityY) * (targetY > body.y ? 1 : -1);
            },

            updatePosition: function (body) {
                body.x += body.velocityX;
                body.y += body.velocityY;
                body.rotation += body.rotationalVelocity;
            }
        }
    };

    opspark.makeApp = function (updateable) {
        var canvas = document.getElementById('canvas');
        var stage = new createjs.Stage(canvas);
        var updateables = updateable ? [].concat(updateable) : [];
        var app = {
            canvas: canvas,
            stage: stage,
            view: new createjs.Container(),
            addUpdateable: function (item) {
                updateables.push(item);
                return app;
            },
            removeUpdateable: function (item) {
                var index = updateables.indexOf(item);
                if (index !== -1) updateables.splice(index, 1);
                return app;
            },
            update: function () {
                updateables.slice().forEach(function (item) { item.update(); });
                stage.update();
            }
        };
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            stage.update();
        }
        stage.addChild(app.view);
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        createjs.Ticker.framerate = settings.framesPerSecond;
        createjs.Ticker.on('tick', app.update);
        return app;
    };

    opspark.startMultiplayer = function () { Multiplayer.startLocalMultiplayer(); };
    opspark.startSinglePlayer = function () { Gamification.startSinglePlayerGame(); };
    opspark.isMultiplayerActive = function () { return Multiplayer.isConnected(); };
}(window));
