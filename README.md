Our juggling club simulation, named The Jester Club, allows jugglers to simulate their props. Furthermore, it includes features such as changing the color, the brightness, the saturation… The user can also save their work to reopen it at a later time. Additionally, that saved file can be downloaded and shared with other users who will be able to open it on their account.

The application is a Maven project designed to be hosted on Render using a Dockerfile: https://cmpt276-group4-jugglingclub.onrender.com

All features except the 3D simulator, the Synchro editor and the Perform demo are covered by automated tests, and all tests currently pass. The tests can be found in src/test/java/com/cmpt276/jugglingclub. Because of time constraints, we did not write automated tests for these three features in this iteration. They also depend on visual and audio output that standard unit assertions cannot check: shader behaviour, lighting, colour saturation, 3D rendering, audio playback, and the timing between the music, Moments and prop motion can only be verified accurately by watching and listening. For this reason, every feature of the 3D simulator, the Synchro editor and the Perform demo was manually tested across different effects, props, motion paths, playback speeds and Moment configurations, to make sure the rendering is smooth and the music, motion and effects stay synchronized.

To run locally, download the whole repository, create a database with your preference language. Then, you can either add the information in the application.properties file in src/main/java/resources, or create environmental variables in a file called .env saved at the root of the web application. The application can be run locally by running the JugglingclubApplication.java file found in src/main/java/com/cmpt276/jugglingclub. 

AI Disclosure: Some AI was used to create this project. Shader was used for the effects in 3D simulator, synchro music editor, demo  so that png can wrap over the product AI used to figure out how to convert the 2D project to a 3D project. Therefore, to send key value and receive value between both simulators. We also used AI in the speed.js file for 2d sim, to create a slider to control the speed of rotating 2D club. Thanks to it, we discovered that the Brevo API can be used for email-based password recovery. AI was used for some of the testing.


Copyright: 

The feature Perform for synchro was inspired by playpoi.com made by flowtoys, using cartesian and polar coordinates to design paths.

The modes/lightning effects were taken from the visionclubs-mode PDF: https://flowtoys2.freshdesk.com/support/solutions/articles/6000187766-the-pages-interface-pages-1-13-overview. Each were screenshots and then given to ChatGPT to remove the rectangle with the number in the corner. The AI slightly modified the pictures as it removed the rectangle. The images were then cropped and reformatted to all have the same size.

3D models used for future features were taken from <sketchfab.com>.

NOTE: the reason 24johnsonl0556-byte have so little push is due to sunk loss fallacy of trying to convert jugglinglab repo into something usuble for this project: https://github.com/jkboyce/jugglinglab

