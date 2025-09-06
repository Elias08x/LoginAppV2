using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api")]
public class LoginController : ControllerBase
{
    // Midlertidig "database"
    private static List<LoginRequest> users = new List<LoginRequest>();

    [HttpPost("register")]
    public IActionResult Register([FromBody] LoginRequest request)
    {
        if (users.Any(u => u.Username == request.Username))
            return BadRequest(new { message = "Username already exists" });

        users.Add(request);
        return Ok(new { message = "User registered successfully!" });
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        var user = users.FirstOrDefault(u => u.Username == request.Username && u.Password == request.Password);
        if (user == null)
            return BadRequest(new { message = "Invalid username or password" });

        return Ok(new { message = "Login successful!" });
    }
}
