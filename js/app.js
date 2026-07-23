var app = angular.module('techfest360', []);

app.controller("eventcontroller", function ($scope) {


    $scope.eventname = "TechFest 2026";
    $scope.organizername = "University Administration";
    $scope.totalparticipants = 0;

    console.log("event controller is loaded");

    $scope.participants = [
        { name: "Alice", email: "alice@student.edu" },
        { name: "Bob", email: "bob@student.edu" }
    ];

    $scope.totalparticipants = $scope.participants.length;

        $scope.showparticipants = false;
        $scope.showDashboard = true;

        $scope.registrationfee = 500;
        $scope.today = new Date();

        $scope.categories=[
            "AI","Web Development","Cyber Security","Cloud Computing","Robotics","IoT"
        ];

        $scope.selectedCategory = "AI";


        $scope.isDisabled = true;
        $scope.allowRegistration = function(){

            $scope.isDisabled = false;
        };


        $scope.isReadOnly = true;
        $scope.toogleReadOnly = function (){
            
            $scope.isReadOnly = !$scope.isReadOnly;
        };

        $scope.organizercolor = "black";


        $scope.participant={};
        $scope.registerparticipant = function () {

            if ($scope.registrationForm.$valid) {

                $scope.participants.push({
                    name: $scope.participant.name,
                    email: $scope.participant.email,
                    phone: $scope.participant.phone
                });

                $scope.totalparticipants = $scope.participants.length;

                $scope.participant = {};
                $scope.registrationForm.$setPristine();
                $scope.registrationForm.$setUntouched();

                alert("Registered Successfully");
            }
            else {
                alert(" Fill All Required Fields Correctly");
            }

        };

    $scope.addparticipant = function () {
        $scope.totalparticipants++;
    };

});