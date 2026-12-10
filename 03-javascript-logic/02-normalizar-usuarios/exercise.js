
export function normalizeUsers(users) {
  var result = []

  users.forEach(user => {
    var firstName = user.firstName.trim()
    var lastName = user.lastName.trim()
    var email = user.email.trim().toLowerCase()

    var firstNameCap = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase()
    var lastNameCap = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase()
    var fullName = firstNameCap + ' ' + lastNameCap

    result.push({fullName: fullName, email: email})
  });

  return result.filter(user => user.email !== '')

}
