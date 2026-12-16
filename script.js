let key = "AIzaSyDpZBCed_HU6uw41Ajh0W-lnRHsMwXqRAc"


function myMap() {

    const myLatLng = {
        lat: 59.2751,
        lng: 15.2136
    };

    // Map properties
    const mapProp = {
        center: new google.maps.LatLng(59.2751, 15.2136),
        zoom: 13,
    };

    // Create map
    const map = new google.maps.Map(
        document.getElementById("googleMap"),
        mapProp
    );

    // Create marker
    const marker = new google.maps.Marker({
        position: myLatLng,
        map: map,
        title: "Örebro"
    });

    const infoWindow = new google.maps.InfoWindow({
        content: `
            <h3>Järntorget</h3>
            <p>Welcome to Örebro! A beautiful city in central Sweden.</p>
            <p>Örebro is known for its historic castle,
            beautiful nature and vibrant city centre.</p>
        `
    });
        infoWindow.open({
            anchor: marker,
            map: map
        });
    marker.addListener("click", () => {
        infoWindow.open({
            anchor: marker,
            map: map
        });
    });

}
