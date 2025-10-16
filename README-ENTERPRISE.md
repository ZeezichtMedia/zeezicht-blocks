# Zeezicht Blocks - Enterprise Edition

Professional, scalable WordPress blocks built with enterprise-level best practices.

## 🏗️ Architecture

### **PSR-4 Autoloading**
```
Zeezicht\Blocks\ → src/
```

### **Class Structure**
```
src/
├── Plugin.php                    # Singleton main class
├── Assets/
│   └── AssetManager.php          # Centralized asset management
├── Blocks/
│   ├── BlockInterface.php        # Contract for all blocks
│   ├── AbstractBlock.php         # Base block functionality
│   ├── BlockRegistry.php         # Block registration
│   └── Gallery/
│       └── GalleryBlock.php      # Gallery implementation
└── Utilities/                    # Shared utilities (future)
```

### **Design Patterns**
- ✅ **Singleton** - Plugin class
- ✅ **Dependency Injection** - AssetManager injected into blocks
- ✅ **Interface Segregation** - BlockInterface
- ✅ **Template Method** - AbstractBlock
- ✅ **Registry** - BlockRegistry

## 📦 Installation

### **Development**
```bash
# Install Node dependencies
npm install

# Install PHP dependencies (optional, requires Composer)
composer install

# Build assets
npm run build

# Watch for changes
npm start
```

### **Production**
```bash
npm install --production
npm run build
```

## 🧪 Code Quality

### **PHP Standards**
```bash
# Check code standards
npm run phpcs
# or: vendor/bin/phpcs

# Fix code standards
npm run phpcs-fix
# or: vendor/bin/phpcbf
```

### **Static Analysis**
```bash
# Run PHPStan
npm run phpstan
# or: vendor/bin/phpstan analyse
```

### **Unit Tests**
```bash
# Run tests
npm run test
# or: vendor/bin/phpunit
```

## 📝 Adding a New Block

### **1. Create Block Class**
```php
<?php
namespace Zeezicht\Blocks\Blocks\YourBlock;

use Zeezicht\Blocks\Blocks\AbstractBlock;

class YourBlock extends AbstractBlock {
    protected $name = 'your-block';
    
    public function register(): void {
        parent::register();
        // Additional registration logic
    }
}
```

### **2. Register in BlockRegistry**
```php
// src/Blocks/BlockRegistry.php
private function init_blocks(): void {
    $this->blocks = array(
        new GalleryBlock( $this->asset_manager ),
        new YourBlock( $this->asset_manager ), // Add here
    );
}
```

### **3. Create Block Assets**
```
src/your-block/
├── block.json
├── index.js
├── style.css
└── editor.css
```

### **4. Build**
```bash
npm run build
```

## 🎯 Best Practices

### **PHP**
- ✅ Follow WordPress Coding Standards
- ✅ Use type hints (PHP 7.4+)
- ✅ Document with PHPDoc
- ✅ Keep classes < 200 lines
- ✅ Keep methods < 50 lines
- ✅ Single Responsibility Principle

### **JavaScript**
- ✅ Use TypeScript (future)
- ✅ Modular components
- ✅ ES6+ syntax
- ✅ Avoid global scope pollution
- ✅ Use WordPress packages (@wordpress/*)

### **CSS**
- ✅ BEM naming convention
- ✅ Mobile-first
- ✅ CSS custom properties
- ✅ Avoid !important
- ✅ Keep specificity low

## 📊 Performance Targets

- ✅ PageSpeed: 90+
- ✅ Lighthouse: 95+
- ✅ LCP: < 2.5s
- ✅ FID: < 100ms
- ✅ CLS: < 0.1
- ✅ JavaScript: < 50KB per block
- ✅ CSS: < 20KB per block

## 🔒 Security

- ✅ Escape all output
- ✅ Sanitize all input
- ✅ Validate data types
- ✅ Use nonces for forms
- ✅ Check capabilities
- ✅ No SQL injection vectors

## 📚 Documentation

### **PHPDoc Example**
```php
/**
 * Register the block
 *
 * @since 1.0.0
 * @return void
 */
public function register(): void {
    // Implementation
}
```

### **JSDoc Example**
```javascript
/**
 * Initialize gallery
 * @param {HTMLElement} element - Gallery container
 * @returns {void}
 */
function initGallery(element) {
    // Implementation
}
```

## 🚀 Deployment

### **Checklist**
- [ ] Run `npm run build`
- [ ] Run `npm run phpcs`
- [ ] Run `npm run test`
- [ ] Update version in `zeezicht-blocks.php`
- [ ] Update version in `package.json`
- [ ] Update CHANGELOG.md
- [ ] Tag release in Git
- [ ] Deploy to production

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Follow coding standards
4. Write tests
5. Commit changes (`git commit -m 'Add amazing feature'`)
6. Push to branch (`git push origin feature/amazing-feature`)
7. Open Pull Request

## 📄 License

GPL v2 or later

---

**Built with ❤️ by Zeezicht Media**
