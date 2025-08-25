abstract class Movie {
  private static _idCounter = 1;
  id: number;
  title: string;
  genre: string;
  ticketPrice: number;
  isShowing: boolean;

  constructor(title: string, genre: string, ticketPrice: number) {
    this.id = Movie._idCounter++;
    this.title = title;
    this.genre = genre;
    this.ticketPrice = ticketPrice;
    this.isShowing = true;
  }

  startShow(): void {
    this.isShowing = true;
  }

  stopShow(): void {
    this.isShowing = false;
  }

  abstract calculateTicketCost(quantity: number): number;
  abstract getSpecialOffers(): string[];
  abstract getMovieInfo(): string;
}

class ActionMovie extends Movie {
  constructor(title: string, ticketPrice: number) {
    super(title, "Hành động", ticketPrice);
  }
  calculateTicketCost(quantity: number): number {
    return this.ticketPrice * quantity;
  }
  getSpecialOffers(): string[] {
    return ["Miễn phí bắp rang", "Tặng poster"];
  }
  getMovieInfo(): string {
    return "Phim hành động gay cấn, kỹ xảo hoành tráng";
  }
}

class ComedyMovie extends Movie {
  constructor(title: string, ticketPrice: number) {
    super(title, "Hài", ticketPrice);
  }
  calculateTicketCost(quantity: number): number {
    let total = this.ticketPrice * quantity;
    if (quantity > 4) total *= 0.9;
    return total;
  }
  getSpecialOffers(): string[] {
    return ["Giảm 10% cho nhóm trên 4 người"];
  }
  getMovieInfo(): string {
    return "Phim hài nhẹ nhàng, vui nhộn";
  }
}

class AnimationMovie extends Movie {
  constructor(title: string, ticketPrice: number) {
    super(title, "Hoạt hình", ticketPrice);
  }
  calculateTicketCost(quantity: number): number {
    return this.ticketPrice * quantity * 0.8;
  }
  getSpecialOffers(): string[] {
    return ["Giảm giá cho trẻ em dưới 12 tuổi"];
  }
  getMovieInfo(): string {
    return "Phim hoạt hình với hình ảnh sống động";
  }
}

class Audience {
  private static _idCounter = 1;
  id: number;
  name: string;
  email: string;
  phone: string;

  constructor(name: string, email: string, phone: string) {
    this.id = Audience._idCounter++;
    this.name = name;
    this.email = email;
    this.phone = phone;
  }
  getDetails(): string {
    return `ID: ${this.id}, Tên: ${this.name}, Email: ${this.email}, SĐT: ${this.phone}`;
  }
}

class TicketBooking {
  private static _idCounter = 1;
  bookingId: number;
  audience: Audience;
  movie: Movie;
  quantity: number;
  totalPrice: number;

  constructor(audience: Audience, movie: Movie, quantity: number) {
    this.bookingId = TicketBooking._idCounter++;
    this.audience = audience;
    this.movie = movie;
    this.quantity = quantity;
    this.totalPrice = movie.calculateTicketCost(quantity);
  }

  getDetails(): string {
    return `Mã đặt vé: ${this.bookingId}, Khán giả: ${this.audience.name}, Phim: ${this.movie.title}, Vé: ${this.quantity}, Tổng tiền: ${this.totalPrice}`;
  }
}

class Cinema {
  movies: Movie[] = [];
  audiences: Audience[] = [];
  bookings: TicketBooking[] = [];

  addMovie(movie: Movie): void {
    this.movies.push(movie);
  }

  addAudience(name: string, email: string, phone: string): Audience {
    const audience = new Audience(name, email, phone);
    this.audiences.push(audience);
    return audience;
  }

  bookTickets(audienceId: number, movieId: number, quantity: number): TicketBooking | null {
    const audience = this.findAudienceById(this.audiences, audienceId);
    const movie = this.findMovieById(this.movies, movieId);
    if (!audience || !movie || !movie.isShowing) return null;
    const booking = new TicketBooking(audience, movie, quantity);
    this.bookings.push(booking);
    return booking;
  }

  cancelMovie(movieId: number): void {
    const movie = this.findMovieById(this.movies, movieId);
    if (movie) movie.stopShow();
  }

  listShowingMovies(): void {
    const showing = this.movies.filter(m => m.isShowing);
    console.log("Danh sách phim đang chiếu:");
    showing.forEach(m => console.log(`- ${m.id}: ${m.title} (${m.genre})`));
  }

  listAudienceBookings(audienceId: number): void {
    const bookings = this.bookings.filter(b => b.audience.id === audienceId);
    console.log(`Danh sách đặt vé của khán giả ${audienceId}:`);
    bookings.forEach(b => console.log(b.getDetails()));
  }

  calculateTotalRevenue(): number {
    return this.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
  }

  getMovieGenreCount(): void {
    const counts = this.movies.reduce((acc: any, movie) => {
      acc[movie.genre] = (acc[movie.genre] || 0) + 1;
      return acc;
    }, {});
    console.log("Thống kê số lượng phim theo thể loại:", counts);
  }

  getMovieSpecialOffers(movieId: number): void {
    const movie = this.findMovieById(this.movies, movieId);
    if (movie) {
      console.log(`Ưu đãi phim ${movie.title}:`, movie.getSpecialOffers());
    }
  }

  findMovieById(collection: Movie[], id: number): Movie | undefined {
    return collection.find(m => m.id === id);
  }
  findAudienceById(collection: Audience[], id: number): Audience | undefined {
    return collection.find(a => a.id === id);
  }
  findTicketBookingById(collection: TicketBooking[], id: number): TicketBooking | undefined {
    return collection.find(b => b.bookingId === id);
  }
}

const cinema = new Cinema();

const a1 = cinema.addAudience("Nguyễn Văn A", "a@gmail.com", "0123456789");
const a2 = cinema.addAudience("Trần Thị B", "b@gmail.com", "0987654321");
cinema.addMovie(new ActionMovie("Fast & Furious", 100));
cinema.addMovie(new ComedyMovie("Mr.Bean", 80));
cinema.addMovie(new AnimationMovie("Frozen", 70));

function runMenu(choice: number) {
  switch (choice) {
    case 1:
      console.log("Thêm khán giả mới");
      cinema.addAudience("User Demo", "demo@gmail.com", "090900999");
      break;

    case 2:
      console.log("Thêm phim mới");
      cinema.addMovie(new ComedyMovie("Phim Hài Demo", 90));
      break;

    case 3:
      console.log("Đặt vé");
      cinema.bookTickets(a1.id, 1, 2);
      break;

    case 4:
      console.log("Ngừng chiếu phim ID=3");
      cinema.cancelMovie(3);
      break;

    case 5:
      cinema.listShowingMovies();
      break;

    case 6:
      cinema.listAudienceBookings(a1.id);
      break;

    case 7:
      console.log("Tổng doanh thu:", cinema.calculateTotalRevenue());
      break;

    case 8:
      cinema.getMovieGenreCount();
      break;

    case 9:
      console.log("Tìm kiếm theo ID = 1");
      const movie = cinema.findMovieById(cinema.movies, 1);
      if (movie) console.log(movie.title, "-", movie.getMovieInfo());
      break;

    case 10:
      cinema.getMovieSpecialOffers(1);
      break;

    case 0:
      console.log(" Thoát chương trình.");
      break;

    default:
      console.log("Lựa chọn không hợp lệ!");
  }
}
