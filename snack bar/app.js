let toastbox = document.getElementById('toastbox');

function showToast(type){
    let toast = document.createElement('div');
    toast.classList.add('toast', type);

    if(type === 'success'){
        toast.innerHTML = " Successfully completed!";
    }
    else if(type === 'error'){
        toast.innerHTML = " Something went wrong!";
    }
    else if(type === 'invalid'){
        toast.innerHTML = "Invalid input!";
    }

    toastbox.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}
