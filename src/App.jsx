import { useMemo, useState, useEffect } from 'react'
import './App.scss'
import Card from './assets/components/card/card'
import Header from './assets/components/header/header'
import data from './data/data.json'

function App() {
  const [valueButton, setValueButton] = useState("all");
  const [extensions, setExtensions] = useState(data);
  const [darkMode, setDarkMode] = useState(false)
  const selectedExtensions = useMemo(() => {
    if (valueButton === "all") {
      return extensions;
    }
    if (valueButton === 'active'){
      return extensions.filter((ext) => ext.isActive);
    }
    if (valueButton === 'inactive'){
      return extensions.filter((ext) => !ext.isActive);
    }
    return extensions; 
  }, [valueButton, extensions]);

  const handleRemove = (id) => {
    setExtensions((prev) => prev.filter((ext) => ext.id !== id));
  };

  const handleActive = (id) => {
    setExtensions(prev => prev.map(ext => ext.id === id ? { ...ext, isActive: !ext.isActive } : ext));
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    console.log(darkMode);
  }, [darkMode]);

  const themeHandleClick = () => {
    setDarkMode(prev => !prev)
  }

  return (
    <>
      <Header 
        darkMode={darkMode}
        themeHandleClick={themeHandleClick}
      />
      <main>
        <section className='extensions'>
          <div className='extensions__content'>
            <h1 className='extensions__content-title'>Extensions List</h1>
            <div className='extensions__button-wrapper'>
              <button value="all" onClick={(e) => setValueButton(e.target.value)} className={`extensions__button${valueButton === "all" ? " extensions__button--active" : ""}`}>All</button>
              <button value="active" onClick={(e) => setValueButton(e.target.value)} className={`extensions__button${valueButton === "active" ? " extensions__button--active" : ""}`}>Active</button>
              <button value="inactive" onClick={(e) => setValueButton(e.target.value)} className={`extensions__button${valueButton === "inactive" ? " extensions__button--active" : ""}`}>Inactive</button>
            </div>
          </div>
          <div className='extensions__gallery'>
              {selectedExtensions.map((ext) => (
                <Card 
                  key={ext.id}
                  image={ext.logo}
                  alt='logo'
                  title={ext.name}
                  text={ext.description}
                  isActive={ext.isActive}
                  remove={() => handleRemove(ext.id)}
                  change={() => handleActive(ext.id)}
                />
              ))}
          </div>
        </section>
      </main>
    </>
  )
}

export default App
