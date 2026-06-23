//array containing names of the videos available on flattube
// declaring his variables globally makes them accessible to all functions, allowing user access and coments

const videoNames = ["bahubali", "i relent", "escape from sobiber"];
const comments = [];

//the below setup allows select video to accept a funtion that manages the comment creation, keeping the code flexible for future enhancements.
//the prompts guide user on the options making it easy for user to make choice
function selectVideo(addComment) {
    const videoValue = prompt("Please select the video you would like to leave a comment about: \n\n- Enter '1' to select the 'bahubali' video\n Enter '2' to select the 'i relent' video\n -Enter '3' to select the 'escape from sobiber'");
    let videoName;
    if (videoValue === '1') {
        videoName = videoName[0];
    }
    else if (videoValue === '2') {
        videoName = videoNames[1];
    }
    else if (videoValue === '3') {
        videoName = videoNames[2];
    }
    else {
        console.log("Error: invalid Video");
        return null;
    }
}

return function () {
    //write code here
};

//The arrow function creates a commentData object with the videoName and comment as properties. The comment is then added to the comments array, and its index is returned for future reference.
console.log("Welcome to FlatTube!");
selectVideo = (videoName, comment) => {
    const commentData = {
        video: videoName,
        text: comment
    };
    comments.push(commentData);
    return comments.length - 1;
};