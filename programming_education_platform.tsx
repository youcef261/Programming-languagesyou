import React, { useState, useEffect } from 'react';
import { Code, Book, Video, Globe, ChevronRight, Menu, X, Play, Terminal, Zap, Users, Award, TrendingUp } from 'lucide-react';

const ProgrammingPlatform = () => {
  const [language, setLanguage] = useState('ar');
  const [activeSection, setActiveSection] = useState('home');
  const [selectedLang, setSelectedLang] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isRTL = language === 'ar';

  const translations = {
    ar: {
      title: 'أكاديمية البرمجة الاحترافية',
      subtitle: 'تعلم البرمجة من الصفر إلى الاحتراف',
      designer: 'مصمم بواسطة: بوخالفة محمد يوسف',
      nav: {
        home: 'الرئيسية',
        languages: 'لغات البرمجة',
        resources: 'المصادر',
        statistics: 'الإحصائيات'
      },
      stats: {
        students: 'طالب نشط',
        languages: 'لغة برمجة',
        tutorials: 'درس تعليمي',
        resources: 'مصدر تعليمي'
      },
      cta: 'ابدأ التعلم الآن',
      features: {
        title: 'لماذا تختار منصتنا؟',
        quality: 'محتوى عالي الجودة',
        qualityDesc: 'دروس مفصلة وشروحات احترافية لكل لغة برمجة',
        interactive: 'تعلم تفاعلي',
        interactiveDesc: 'أمثلة عملية وتمارين تطبيقية مباشرة',
        support: 'دعم مستمر',
        supportDesc: 'مجتمع نشط ومدربين متاحين للإجابة على استفساراتك'
      }
    },
    en: {
      title: 'Professional Programming Academy',
      subtitle: 'Learn Programming from Zero to Hero',
      designer: 'Designed by: Boukhalfa Mohamed Youcef',
      nav: {
        home: 'Home',
        languages: 'Languages',
        resources: 'Resources',
        statistics: 'Statistics'
      },
      stats: {
        students: 'Active Students',
        languages: 'Languages',
        tutorials: 'Tutorials',
        resources: 'Resources'
      },
      cta: 'Start Learning Now',
      features: {
        title: 'Why Choose Our Platform?',
        quality: 'High Quality Content',
        qualityDesc: 'Detailed lessons and professional explanations for each language',
        interactive: 'Interactive Learning',
        interactiveDesc: 'Practical examples and hands-on exercises',
        support: 'Continuous Support',
        supportDesc: 'Active community and available instructors'
      }
    }
  };

  const t = translations[language];

  const programmingLanguages = [
    {
      name: 'Python',
      icon: '🐍',
      color: 'from-blue-500 to-yellow-500',
      difficulty: 'Beginner Friendly',
      difficultyAr: 'مناسب للمبتدئين',
      description: 'General-purpose language excellent for AI, data science, web development, and automation',
      descriptionAr: 'لغة متعددة الاستخدامات ممتازة للذكاء الاصطناعي وعلم البيانات وتطوير الويب والأتمتة',
      useCases: ['AI & Machine Learning', 'Web Development', 'Data Analysis', 'Automation'],
      useCasesAr: ['الذكاء الاصطناعي', 'تطوير الويب', 'تحليل البيانات', 'الأتمتة'],
      frameworks: ['Django', 'Flask', 'TensorFlow', 'PyTorch', 'Pandas'],
      marketShare: '29.5%',
      avgSalary: '$120,000',
      codeExample: `# Python Example: Data Analysis
import pandas as pd
import matplotlib.pyplot as plt

# Load and analyze data
data = pd.read_csv('sales.csv')
monthly_sales = data.groupby('month')['revenue'].sum()

# Visualize results
plt.figure(figsize=(10, 6))
monthly_sales.plot(kind='bar', color='skyblue')
plt.title('Monthly Sales Revenue')
plt.xlabel('Month')
plt.ylabel('Revenue ($)')
plt.show()

# Advanced: Machine Learning
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

X = data[['marketing_spend', 'product_price']]
y = data['sales']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

model = LinearRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`
    },
    {
      name: 'JavaScript',
      icon: '⚡',
      color: 'from-yellow-400 to-yellow-600',
      difficulty: 'Beginner to Advanced',
      difficultyAr: 'من المبتدئ للمحترف',
      description: 'Essential for web development, runs in browsers and servers (Node.js)',
      descriptionAr: 'ضروري لتطوير الويب، يعمل في المتصفحات والخوادم (Node.js)',
      useCases: ['Frontend Development', 'Backend (Node.js)', 'Mobile Apps', 'Game Development'],
      useCasesAr: ['تطوير الواجهات', 'الخوادم', 'تطبيقات الجوال', 'تطوير الألعاب'],
      frameworks: ['React', 'Vue.js', 'Angular', 'Node.js', 'Express'],
      marketShare: '63.8%',
      avgSalary: '$115,000',
      codeExample: `// JavaScript Example: Modern Web App
// React Component with Hooks
import React, { useState, useEffect } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    // Fetch from API
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = () => {
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  return (
    <div className="todo-app">
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      {todos.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
}

// Node.js Backend Example
const express = require('express');
const app = express();

app.get('/api/todos', async (req, res) => {
  const todos = await db.query('SELECT * FROM todos');
  res.json(todos);
});

app.listen(3000);`
    },
    {
      name: 'Java',
      icon: '☕',
      color: 'from-red-500 to-orange-500',
      difficulty: 'Intermediate',
      difficultyAr: 'متوسط',
      description: 'Enterprise-level applications, Android development, and large-scale systems',
      descriptionAr: 'تطبيقات المؤسسات وتطوير أندرويد والأنظمة واسعة النطاق',
      useCases: ['Enterprise Software', 'Android Apps', 'Big Data', 'Cloud Computing'],
      useCasesAr: ['برمجيات المؤسسات', 'تطبيقات أندرويد', 'البيانات الضخمة', 'الحوسبة السحابية'],
      frameworks: ['Spring Boot', 'Hibernate', 'Android SDK', 'Apache Kafka'],
      marketShare: '30.5%',
      avgSalary: '$125,000',
      codeExample: `// Java Example: Spring Boot Microservice
@RestController
@RequestMapping("/api/users")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        User user = userService.findById(id);
        return ResponseEntity.ok(user);
    }
    
    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User created = userService.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}

// Advanced: Reactive Programming with Spring WebFlux
@Service
public class UserService {
    
    @Autowired
    private UserRepository repository;
    
    public Flux<User> getAllUsers() {
        return repository.findAll()
            .delayElements(Duration.ofMillis(100))
            .map(user -> {
                user.setLastAccessed(LocalDateTime.now());
                return user;
            });
    }
    
    public Mono<User> createUser(User user) {
        return repository.save(user)
            .doOnSuccess(u -> log.info("User created: {}", u.getId()));
    }
}`
    },
    {
      name: 'C++',
      icon: '⚙️',
      color: 'from-blue-600 to-purple-600',
      difficulty: 'Advanced',
      difficultyAr: 'متقدم',
      description: 'High-performance systems, game engines, operating systems, and embedded systems',
      descriptionAr: 'الأنظمة عالية الأداء ومحركات الألعاب وأنظمة التشغيل والأنظمة المدمجة',
      useCases: ['Game Engines', 'Operating Systems', 'Real-time Systems', 'High-frequency Trading'],
      useCasesAr: ['محركات الألعاب', 'أنظمة التشغيل', 'الأنظمة الفورية', 'التداول عالي التردد'],
      frameworks: ['Qt', 'Unreal Engine', 'Boost', 'POCO'],
      marketShare: '20.6%',
      avgSalary: '$130,000',
      codeExample: `// C++ Example: Modern C++17/20
#include <iostream>
#include <vector>
#include <algorithm>
#include <memory>
#include <ranges>

// Template Class with Smart Pointers
template<typename T>
class DataProcessor {
private:
    std::vector<std::unique_ptr<T>> data;
    
public:
    void addData(std::unique_ptr<T> item) {
        data.push_back(std::move(item));
    }
    
    // Range-based processing (C++20)
    auto filterAndTransform(auto predicate, auto transformer) {
        return data | std::views::filter(predicate)
                    | std::views::transform(transformer);
    }
};

// Game Engine Example
class GameObject {
    Vector3 position;
    Vector3 velocity;
    
public:
    void update(float deltaTime) {
        position += velocity * deltaTime;
        checkCollisions();
        updatePhysics(deltaTime);
    }
    
    void render(Renderer& renderer) {
        renderer.draw(mesh, position, rotation);
    }
};

// Multi-threading Example
#include <thread>
#include <mutex>

std::mutex mtx;
void processChunk(std::vector<int>& data, int start, int end) {
    for(int i = start; i < end; ++i) {
        std::lock_guard<std::mutex> lock(mtx);
        data[i] *= 2;
    }
}`
    },
    {
      name: 'Go',
      icon: '🔷',
      color: 'from-cyan-400 to-blue-500',
      difficulty: 'Intermediate',
      difficultyAr: 'متوسط',
      description: 'Cloud services, microservices, DevOps tools, and high-concurrency systems',
      descriptionAr: 'الخدمات السحابية والخدمات المصغرة وأدوات DevOps والأنظمة عالية التزامن',
      useCases: ['Cloud Infrastructure', 'Microservices', 'DevOps Tools', 'Network Programming'],
      useCasesAr: ['البنية السحابية', 'الخدمات المصغرة', 'أدوات DevOps', 'برمجة الشبكات'],
      frameworks: ['Gin', 'Echo', 'gRPC', 'Kubernetes'],
      marketShare: '11.2%',
      avgSalary: '$135,000',
      codeExample: `// Go Example: Concurrent Web Server
package main

import (
    "encoding/json"
    "log"
    "net/http"
    "sync"
    "time"
)

type Server struct {
    mu    sync.RWMutex
    cache map[string]interface{}
}

func (s *Server) handleRequest(w http.ResponseWriter, r *http.Request) {
    // Concurrent request handling
    go s.logRequest(r)
    
    s.mu.RLock()
    data, exists := s.cache[r.URL.Path]
    s.mu.RUnlock()
    
    if !exists {
        data = s.fetchData(r.URL.Path)
        s.mu.Lock()
        s.cache[r.URL.Path] = data
        s.mu.Unlock()
    }
    
    json.NewEncoder(w).Encode(data)
}

// Goroutines and Channels
func processData(ch <-chan Data, results chan<- Result) {
    for data := range ch {
        result := compute(data)
        results <- result
    }
}

func main() {
    server := &Server{cache: make(map[string]interface{})}
    http.HandleFunc("/api/", server.handleRequest)
    
    log.Fatal(http.ListenAndServe(":8080", nil))
}`
    },
    {
      name: 'Rust',
      icon: '🦀',
      color: 'from-orange-600 to-red-600',
      difficulty: 'Advanced',
      difficultyAr: 'متقدم',
      description: 'Memory-safe systems programming, WebAssembly, blockchain, and high-performance applications',
      descriptionAr: 'برمجة أنظمة آمنة للذاكرة وWebAssembly وblockchain والتطبيقات عالية الأداء',
      useCases: ['Systems Programming', 'WebAssembly', 'Blockchain', 'Embedded Systems'],
      useCasesAr: ['برمجة الأنظمة', 'WebAssembly', 'بلوكتشين', 'الأنظمة المدمجة'],
      frameworks: ['Tokio', 'Actix', 'Rocket', 'Diesel'],
      marketShare: '9.3%',
      avgSalary: '$140,000',
      codeExample: `// Rust Example: Safe Concurrent Programming
use std::sync::{Arc, Mutex};
use tokio::task;

#[derive(Clone)]
struct DataStore {
    data: Arc<Mutex<Vec<String>>>,
}

impl DataStore {
    async fn add_item(&self, item: String) {
        let mut data = self.data.lock().unwrap();
        data.push(item);
    }
    
    async fn process_async(&self) -> Result<(), Box<dyn std::error::Error>> {
        let handles: Vec<_> = (0..10)
            .map(|i| {
                let store = self.clone();
                task::spawn(async move {
                    store.add_item(format!("Item {}", i)).await;
                })
            })
            .collect();
        
        for handle in handles {
            handle.await?;
        }
        Ok(())
    }
}

// Pattern Matching and Result Type
fn divide(a: f64, b: f64) -> Result<f64, String> {
    match b {
        0.0 => Err("Division by zero".to_string()),
        _ => Ok(a / b)
    }
}`
    },
    {
      name: 'TypeScript',
      icon: '📘',
      color: 'from-blue-500 to-blue-700',
      difficulty: 'Intermediate',
      difficultyAr: 'متوسط',
      description: 'Typed superset of JavaScript for large-scale applications with better tooling',
      descriptionAr: 'نسخة محسّنة من JavaScript بأنواع بيانات محددة للتطبيقات الكبيرة',
      useCases: ['Enterprise Web Apps', 'Full-stack Development', 'Mobile (React Native)', 'Desktop Apps'],
      useCasesAr: ['تطبيقات الويب للمؤسسات', 'التطوير الكامل', 'تطبيقات الجوال', 'تطبيقات سطح المكتب'],
      frameworks: ['Angular', 'Next.js', 'NestJS', 'TypeORM'],
      marketShare: '34.8%',
      avgSalary: '$122,000',
      codeExample: `// TypeScript Example: Type-safe Full-stack
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

class UserService {
  private users: Map<number, User> = new Map();
  
  async createUser(data: Omit<User, 'id'>): Promise<User> {
    const id = Date.now();
    const user: User = { id, ...data };
    this.users.set(id, user);
    return user;
  }
  
  async findByRole<T extends User['role']>(
    role: T
  ): Promise<User[]> {
    return Array.from(this.users.values())
      .filter(u => u.role === role);
  }
}

// Advanced: Generic Repository Pattern
class Repository<T extends { id: number }> {
  constructor(private items: Map<number, T> = new Map()) {}
  
  async save(item: T): Promise<T> {
    this.items.set(item.id, item);
    return item;
  }
  
  async find(predicate: (item: T) => boolean): Promise<T[]> {
    return Array.from(this.items.values()).filter(predicate);
  }
}`
    },
    {
      name: 'Swift',
      icon: '🍎',
      color: 'from-orange-500 to-pink-500',
      difficulty: 'Intermediate',
      difficultyAr: 'متوسط',
      description: 'Apple ecosystem development - iOS, macOS, watchOS, and tvOS applications',
      descriptionAr: 'تطوير تطبيقات نظام أبل - iOS و macOS و watchOS و tvOS',
      useCases: ['iOS Apps', 'macOS Apps', 'SwiftUI', 'Server-side Swift'],
      useCasesAr: ['تطبيقات iOS', 'تطبيقات macOS', 'SwiftUI', 'Swift للخوادم'],
      frameworks: ['SwiftUI', 'UIKit', 'Combine', 'Vapor'],
      marketShare: '5.8%',
      avgSalary: '$128,000',
      codeExample: `// Swift Example: SwiftUI Modern App
import SwiftUI
import Combine

struct ContentView: View {
    @StateObject var viewModel = TaskViewModel()
    @State private var newTask = ""
    
    var body: some View {
        NavigationView {
            VStack {
                HStack {
                    TextField("New task", text: $newTask)
                        .textFieldStyle(RoundedBorderTextFieldStyle())
                    Button("Add") {
                        viewModel.addTask(newTask)
                        newTask = ""
                    }
                }
                .padding()
                
                List(viewModel.tasks) { task in
                    TaskRow(task: task)
                }
            }
            .navigationTitle("Tasks")
        }
    }
}

class TaskViewModel: ObservableObject {
    @Published var tasks: [Task] = []
    private var cancellables = Set<AnyCancellable>()
    
    func addTask(_ title: String) {
        let task = Task(title: title)
        tasks.append(task)
    }
}`
    }
  ];

  const resources = [
    {
      titleEn: 'Complete Python Bootcamp',
      titleAr: 'دورة بايثون الكاملة',
      type: 'video',
      duration: '42 hours',
      rating: 4.8,
      students: '125,000'
    },
    {
      titleEn: 'JavaScript: The Advanced Concepts',
      titleAr: 'JavaScript: المفاهيم المتقدمة',
      type: 'course',
      duration: '28 hours',
      rating: 4.9,
      students: '98,000'
    },
    {
      titleEn: 'System Design Interview Guide',
      titleAr: 'دليل مقابلات تصميم الأنظمة',
      type: 'article',
      duration: '15 hours',
      rating: 4.7,
      students: '67,000'
    }
  ];

  const statistics = {
    totalStudents: 250000,
    totalLanguages: 8,
    totalTutorials: 15420,
    totalResources: 110254
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/95 backdrop-blur-lg shadow-2xl' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Terminal className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {t.title}
                </h1>
                <p className="text-xs text-gray-400">{t.designer}</p>
              </div>
            </div>

            <nav className="hidden md:flex gap-6">
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === key
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  {value}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all"
              >
                <Globe className="w-5 h-5" />
                <span>{language === 'ar' ? 'English' : 'عربي'}</span>
              </button>
              <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-full">
            <span className="text-cyan-400 text-sm font-semibold">✨ {language === 'ar' ? 'أكثر من 110,254 مصدر تعليمي' : '110,254+ Educational Resources'}</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
            {t.subtitle}
          </h2>
          
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            {language === 'ar' 
              ? 'منصة تعليمية شاملة مع قاعدة بيانات ضخمة تحتوي على آلاف الدروس والأمثلة العملية لكل لغة برمجة'
              : 'Comprehensive educational platform with massive database containing thousands of lessons and practical examples for every programming language'}
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            {[
              { value: statistics.totalStudents.toLocaleString(), label: t.stats.students, icon: Users },
              { value: statistics.totalLanguages, label: t.stats.languages, icon: Code },
              { value: statistics.totalTutorials.toLocaleString(), label: t.stats.tutorials, icon: Book },
              { value: statistics.totalResources.toLocaleString(), label: t.stats.resources, icon: Award }
            ].map((stat, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border border-gray-700 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
                <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {stat.value}+
                </div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50">
            {t.cta}
            <ChevronRight className="inline-block w-5 h-5 mr-2" />
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-900/50">
        <div className="container mx-auto">
          <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {t.features.title}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: t.features.quality, desc: t.features.qualityDesc, icon: Award },
              { title: t.features.interactive, desc: t.features.interactiveDesc, icon: Zap },
              { title: t.features.support, desc: t.features.supportDesc, icon: Users }
            ].map((feature, i) => (
              <div key={i} className="group p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105">
                <feature.icon className="w-12 h-12 mb-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-bold mb-3">{feature.title}</h4>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programming Languages Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h3 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {language === 'ar' ? 'لغات البرمجة' : 'Programming Languages'}
          </h3>
          <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">
            {language === 'ar' 
              ? 'اكتشف لغات البرمجة الأكثر طلباً في سوق العمل مع شروحات مفصلة وأمثلة عملية'
              : 'Discover the most in-demand programming languages with detailed explanations and practical examples'}
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programmingLanguages.map((lang, i) => (
              <div key={i} 
                   onClick={() => setSelectedLang(selectedLang === i ? null : i)}
                   className="group cursor-pointer bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105 overflow-hidden">
                <div className={`p-6 bg-gradient-to-r ${lang.color} bg-opacity-10`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{lang.icon}</div>
                      <div>
                        <h4 className="text-2xl font-bold">{lang.name}</h4>
                        <p className="text-sm text-gray-400">
                          {isRTL ? lang.difficultyAr : lang.difficulty}
                        </p>
                      </div>
                    </div>
                    <TrendingUp className="w-6 h-6 text-green-400" />
                  </div>
                  
                  <p className="text-gray-300 mb-4 text-sm">
                    {isRTL ? lang.descriptionAr : lang.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(isRTL ? lang.useCasesAr : lang.useCases).slice(0, 3).map((use, j) => (
                      <span key={j} className="px-3 py-1 bg-gray-800 rounded-full text-xs text-cyan-400">
                        {use}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="text-gray-400">{language === 'ar' ? 'الحصة السوقية:' : 'Market Share:'}</span>
                      <span className="text-cyan-400 font-bold ml-2">{lang.marketShare}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">{language === 'ar' ? 'متوسط الراتب:' : 'Avg Salary:'}</span>
                      <span className="text-green-400 font-bold ml-2">{lang.avgSalary}</span>
                    </div>
                  </div>
                </div>
                
                {selectedLang === i && (
                  <div className="p-6 border-t border-gray-700 animate-fadeIn">
                    <h5 className="text-lg font-bold mb-3 text-cyan-400">
                      {language === 'ar' ? 'الأطر الشائعة:' : 'Popular Frameworks:'}
                    </h5>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {lang.frameworks.map((fw, j) => (
                        <span key={j} className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg text-sm">
                          {fw}
                        </span>
                      ))}
                    </div>
                    
                    <h5 className="text-lg font-bold mb-3 text-cyan-400">
                      {language === 'ar' ? 'مثال على الكود:' : 'Code Example:'}
                    </h5>
                    <div className="bg-gray-950 rounded-lg p-4 overflow-x-auto">
                      <pre className="text-xs text-gray-300" style={{direction: 'ltr', textAlign: 'left'}}>
                        <code>{lang.codeExample}</code>
                      </pre>
                    </div>
                    
                    <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 rounded-lg transition-all duration-300 font-semibold">
                      {language === 'ar' ? 'ابدأ التعلم' : 'Start Learning'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 px-4 bg-gray-900/50">
        <div className="container mx-auto">
          <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {language === 'ar' ? 'المصادر التعليمية' : 'Learning Resources'}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((resource, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    {resource.type === 'video' && <Video className="w-8 h-8 text-cyan-400" />}
                    {resource.type === 'course' && <Book className="w-8 h-8 text-blue-400" />}
                    {resource.type === 'article' && <Code className="w-8 h-8 text-purple-400" />}
                    <span className="px-3 py-1 bg-gray-800 rounded-full text-xs text-cyan-400 uppercase">
                      {resource.type}
                    </span>
                  </div>
                  
                  <h4 className="text-xl font-bold mb-2">
                    {isRTL ? resource.titleAr : resource.titleEn}
                  </h4>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                    <span>⏱ {resource.duration}</span>
                    <span>⭐ {resource.rating}</span>
                    <span>👥 {resource.students}</span>
                  </div>
                  
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 hover:from-cyan-500 hover:to-blue-500 rounded-lg transition-all duration-300 flex items-center justify-center gap-2">
                    <Play className="w-4 h-4" />
                    {language === 'ar' ? 'ابدأ الآن' : 'Start Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-950 border-t border-gray-800">
        <div className="container mx-auto text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              {t.title}
            </h3>
            <p className="text-gray-400 mb-4">{t.designer}</p>
          </div>
          
          <div className="flex justify-center gap-8 mb-6 text-sm text-gray-400">
            <a href="#" className="hover:text-cyan-400 transition-colors">{language === 'ar' ? 'عن المنصة' : 'About'}</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">{language === 'ar' ? 'اتصل بنا' : 'Contact'}</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">{language === 'ar' ? 'الخصوصية' : 'Privacy'}</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">{language === 'ar' ? 'الشروط' : 'Terms'}</a>
          </div>
          
          <p className="text-gray-500 text-sm">
            {language === 'ar' 
              ? '© 2024 جميع الحقوق محفوظة | منصة تعليمية احترافية'
              : '© 2024 All Rights Reserved | Professional Learning Platform'}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ProgrammingPlatform;