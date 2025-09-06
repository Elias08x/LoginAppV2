using Microsoft.AspNetCore.Mvc;
using LoginApp.Models;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace LoginApp.Controllers
{
    [ApiController]
    [Route("api")]
    public class LoginController : ControllerBase
    {
        private readonly AppDbContext _db;

        public LoginController(AppDbContext db)
        {
            _db = db;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] User user)
        {
            if (await _db.Users.AnyAsync(u => u.Username == user.Username))
                return BadRequest(new { message = "Username already exists" });

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            return Ok(new { message = "User registered!" });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] User user)
        {
            var existingUser = await _db.Users.FirstOrDefaultAsync(u =>
                u.Username == user.Username && u.Password == user.Password);

            if (existingUser == null)
                return BadRequest(new { message = "Invalid credentials" });

            return Ok(new { message = "Login successful!" });
        }
    }
}
