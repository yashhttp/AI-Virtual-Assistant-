import pkg from 'jsonwebtoken'


const genToken = async(userId)=>{
    try {
        const token = await pkg.sign({userId}, process.env.JWT_SECRET, {expiresIn : "10d"})
        return token
        
    } catch (error) {
        console.log("error in genToken", error)
        
    }

}

export default genToken