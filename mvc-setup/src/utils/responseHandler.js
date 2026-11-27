const successHandler = (statusCode,status,message,res,data=[])=>{
    res.status(statusCode).json({
        status:status,
        message:message,
        data: data
    })
}

const errHandler = (statusCode,status,message,res)=>{
    res.status(statusCode).json({
        status:status,
        message:message,
    })
}

export {successHandler,errHandler}