<?
require "api/lib/validation.php";

session_start();

// check competition is still running:
if(competitionIsClosed()) {
  header('Location: /closed.html');
  exit();
}

?><!DOCTYPE html>
<html xmlns:fb="http://ogp.me/ns/fb#">
<head prefix="og: http://ogp.me/ns# fb: http://ogp.me/ns/fb# website: http://ogp.me/ns/website#">
  <title>FootyTable Microsite</title>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
  <meta property="og:title" content="The Sportsbet Footy Show Table Competition" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.footyshowtable.com" />
  <meta property="og:image" content="" />
  <script type="text/javascript" src="https://connect.facebook.net/en_US/sdk.js"></script>
  <!--~ AngularJS included in head so it can manage element visibility during page-load/initial setup -->
  <!--+<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.2.20/angular.min.js"></script>-->
  <script data-remove src="js/third-party/angular.min.js"></script>
  <link href='http://fonts.googleapis.com/css?family=Roboto:400,900' rel='stylesheet' type='text/css' />
  <!-- build:css css/main.min.css -->
  <link rel="stylesheet" type="text/css" href="css/main.css" />
  <!-- endbuild -->
</head>
<body ng-app="App" ng-cloak>

  <!--~ CONTENT -->
  <div id="main" ng-controller="MainController">
    <div resizable id="content" ng-include="getCurrentScreen()"></div>
  </div>

  <div alert></div>

  <!--~ CDN Scripts -->
  <!--+<script src="http://cdnjs.cloudflare.com/ajax/libs/gsap/1.10.3/TweenLite.min.js"></script>-->
  <!--+<script src="http://cdnjs.cloudflare.com/ajax/libs/angular.js/1.2.20/angular-touch.min.js"></script>-->
  <!--~<script src="http://cdnjs.cloudflare.com/ajax/libs/angular-retina/0.3.1/angular-retina.min.js"></script>-->

  <!--~ temp local scripts -->
  <script data-remove src="js/third-party/angular-touch.min.js"></script>
  <script data-remove src="js/third-party/TweenLite.min.js"></script>

  <!-- build:js({.tmp,src}) js/main.min.js -->
  <script src='js/third-party/tai-placeholder.js'></script>
  <script src="js/utils.js"></script>
  <script src="js/app.js"></script>
  <script src="js/directives/alert.js"></script>
  <script src="js/directives/resizable.js"></script>
  <script src="js/directives/toggleclass.js"></script>
  <script src="js/controllers/main.js"></script>
  <script src="js/controllers/landingScreen.js"></script>
  <script src="js/controllers/selectionScreen.js"></script>
  <script src="js/controllers/entryForm.js"></script>
  <script src="js/controllers/confirmationScreen.js"></script>
  <script src="js/model/appModel.js"></script>
  <script src="js/model/fbModel.js"></script>
  <script src="js/providers/facebookService.js"></script>
  <script src="js/providers/apiService.js"></script>
  <script src="js/providers/config.js"></script>
  <script src="js/providers/metrics.js"></script>
  <!-- endbuild -->

</body>
</html>