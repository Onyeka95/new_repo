import React, { useEffect, useState } from 'react';

function UserProfile () {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(true)
    
    useEffect(() => {
         setTimeout(() => {
            setUser({ name: "Akaba Mike", email: "akabamk545@gmail.com"});
            setLoading(false);
    }, 5000) ;
        
        }, []);
    if(loading) {
        return(
            <div>loading user data...</div>
        )
    }
        


    return (
        <div>
          <h2>User Profile</h2>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
    );
}

export default UserProfile;