package br.com.jose.cadcolecionador.endpoint;

import java.util.List;

import javax.inject.Inject;
import javax.ws.rs.Consumes;
import javax.ws.rs.DELETE;
import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.PUT;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import javax.ws.rs.QueryParam;
import javax.ws.rs.core.MediaType;

import br.com.jose.cadcolecionador.business.CarroBss;
import br.com.jose.cadcolecionador.business.ColecionadorBss;
import br.com.jose.cadcolecionador.models.Carro;
import br.com.jose.cadcolecionador.models.Colecionador;

@Path("/carro")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class CarroEP {

	@Inject
	private CarroBss carroBss;
	@Inject
	private ColecionadorBss colecionadorBss;

	@GET
	public List<Carro> getList() {
		return carroBss.getList();

	}

	@POST
	public Carro create(Carro carro) {
		Colecionador col = colecionadorBss.getEntity(carro.getCpf());
		if (col == null) {
			return null;
		} else {
			carroBss.create(carro);
			return carro;

		}
	}

	@PUT
	public Carro update(Carro carro) {
		carroBss.update(carro);
		return carro;
	}

	@DELETE
	@Path("/{id}")
	public void delete(@PathParam("id") int id) {
		carroBss.delete(id);
	}

	@GET
	@Path("/buscar")
	public List<Carro> pesquisar(@QueryParam("cpf") String cpf, @QueryParam("placa") String placa) {

		carroBss.pesquisar(cpf, placa);

		return carroBss.pesquisar(cpf, placa);
	}

}
