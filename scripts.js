function Calculadora(){
    const display = document.querySelector('#display')
    
    this.typeDisplay = function(){
        document.addEventListener('click', (event)=>{
            const element = event.target
            
            if(element.classList.contains('btn-num')){
                this.typeNumbers(element)
            }

            if(element.classList.contains('btn-clear-all')){
                this.clearAll()
            }

            if(element.classList.contains('btn-delete-one')){
                this.deleteOne()
            }

            if(element.classList.contains('btn-equals')){
                this.equals()
            }
        })
    }

    this.typeNumbers = function(element) {display.value += element.innerText}

    this.clearAll = function(){display.value = ''}

    this.deleteOne = function(){display.value = display.value.slice(0,-1)}

    this.equals = function(){
        try{
            display.value = eval(display.value)
        } catch {
            display.value = "Error"
            setTimeout(() => display.value = '', 1500)
        }
    }

    
}

const calc = new Calculadora()
calc.typeDisplay()