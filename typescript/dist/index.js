"use strict";
function generateError(message, code) {
    throw { message: message, errorCode: code };
}
console.log(generateError('the application crashed', 500));
