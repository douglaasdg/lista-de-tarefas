$(document).ready(function() {
    $('form').on('submit', function(e) {
        e.preventDefault();

        const novaTarefa = $('#nova-tarefa').val().trim();
        if (!novaTarefa) return; // Evita tarefas vazias

        const novoItem = $(`
            <li>
                <div class="overlay-tarefa">
                    <p>${novaTarefa}</p>
                </div>
            </li>
        `);

        $('ul').append(novoItem);
        $('#nova-tarefa').val('');
    });

    // Delegação de evento para marcar/desmarcar
    $('ul').on('click', '.overlay-tarefa', function() {
        $(this).find('p').toggleClass('concluida');
    });
});